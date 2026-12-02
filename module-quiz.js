/**
 * TDS Training Portal - Embedded Per-Module Knowledge Check
 *
 * Automatically mounts an interactive Module Quiz at the bottom of every
 * Technician and Sales training module page using window.TDS_QUIZ_DATA.
 *
 * - Passing (>= 80%) automatically marks the module Complete in TDSProgress.
 * - Saves best scores per module (synced with the Final Exam hub).
 * - Includes Missed Questions Review, one-click Netlify Forms submission
 *   to the Shop Manager (quiz-results), and a Next Module / Final Exam button.
 */
(function () {
    function shuffle(arr) {
        const copy = [...arr];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function escapeHtml(s) {
        return String(s).replace(/[&<>"']/g, c => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[c]));
    }

    function findCurrentModule() {
        if (!window.TDS_QUIZ_DATA) return null;
        const pathname = window.location.pathname.replace(/^\/+/, '');
        for (const portalKey of ['shop', 'sales']) {
            const portal = window.TDS_QUIZ_DATA[portalKey];
            const idx = portal.modules.findIndex(m => pathname.endsWith(m.url));
            if (idx !== -1) {
                return {
                    portalKey,
                    portal,
                    module: portal.modules[idx],
                    nextModule: portal.modules[idx + 1] || null
                };
            }
        }
        return null;
    }

    function mountModuleQuiz() {
        const match = findCurrentModule();
        if (!match) return;
        if (document.getElementById('tds-module-quiz')) return;

        const main = document.querySelector('main');
        if (!main) return;

        const { portalKey, portal, module, nextModule } = match;
        const isShop = portalKey === 'shop';
        const borderAccent = isShop ? 'border-blue-600' : 'border-amber-500';
        const badgeAccent = isShop ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-900';

        const section = document.createElement('section');
        section.id = 'tds-module-quiz';
        section.className = `no-print mt-12 bg-white rounded-xl shadow-md border-t-4 ${borderAccent} p-6 sm:p-8`;
        main.appendChild(section);

        let questions = [];
        let qIndex = 0;
        let score = 0;
        let missed = [];

        function getSavedRecord() {
            if (!window.TDSProgress) return null;
            return window.TDSProgress.getQuizScores(portalKey)[module.id] || null;
        }

        function renderIntro() {
            const record = getSavedRecord();
            const passed = record && record.bestPercentage >= 80;
            const statusPill = record
                ? `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${passed ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}">${passed ? '&#10003; Passed' : 'In Progress'} &bull; Best: ${record.bestPercentage}% (${record.bestScore}/${record.total})</span>`
                : `<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">Not taken yet</span>`;

            section.innerHTML = `
                <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div class="flex flex-wrap items-center gap-2 mb-2">
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide ${badgeAccent}">Module Knowledge Check</span>
                            ${statusPill}
                        </div>
                        <h3 class="text-2xl sm:text-3xl font-bold text-gray-900">${escapeHtml(module.title)} Quiz</h3>
                        <p class="text-sm sm:text-base text-gray-600 mt-1">${escapeHtml(module.subtitle)} (${module.questions.length} questions &mdash; score 80%+ to automatically mark this module complete.)</p>
                    </div>
                    <div class="flex flex-wrap items-center gap-3 flex-shrink-0">
                        <button type="button" id="tds-mq-start" class="${portal.accentBg} font-bold px-6 py-3 rounded-lg text-sm shadow-sm transition-colors">
                            ${record ? 'Retake Module Quiz' : 'Start Module Quiz'}
                        </button>
                        <a href="${portal.finalExamUrl}" class="px-4 py-3 rounded-lg text-sm font-semibold border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">
                            Final Exam Hub &rarr;
                        </a>
                    </div>
                </div>
            `;

            section.querySelector('#tds-mq-start').addEventListener('click', startQuiz);
        }

        function startQuiz() {
            questions = shuffle(module.questions);
            qIndex = 0;
            score = 0;
            missed = [];
            renderQuestion();
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        function renderQuestion() {
            const q = questions[qIndex];
            const pct = Math.round(((qIndex + 1) / questions.length) * 100);
            const shuffledOptions = shuffle(q.o);

            section.innerHTML = `
                <div class="flex items-center justify-between gap-3 mb-4">
                    <div>
                        <span class="text-xs font-bold uppercase tracking-wide ${portal.accentText}">${escapeHtml(module.title)} Quiz</span>
                        <h3 class="text-lg font-bold text-gray-900">Question ${qIndex + 1} of ${questions.length}</h3>
                    </div>
                    <button type="button" id="tds-mq-cancel" class="text-xs font-semibold text-gray-500 hover:text-gray-900 border border-gray-300 rounded-md px-3 py-1">Exit Quiz</button>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2 mb-6">
                    <div class="${portal.accentBar} h-2 rounded-full transition-all duration-300" style="width: ${pct}%"></div>
                </div>
                <p class="text-lg sm:text-xl font-semibold text-gray-900 mb-5">${escapeHtml(q.q)}</p>
                <div id="tds-mq-options" class="space-y-3"></div>
                <p id="tds-mq-feedback" class="mt-5 text-base font-bold min-h-[1.5rem]"></p>
                <div class="mt-5 flex justify-end">
                    <button type="button" id="tds-mq-next" class="hidden bg-gray-900 hover:bg-gray-800 text-white font-bold px-6 py-2.5 rounded-lg text-sm transition-colors">
                        ${qIndex === questions.length - 1 ? 'See Results' : 'Next Question &rarr;'}
                    </button>
                </div>
            `;

            const optionsEl = section.querySelector('#tds-mq-options');
            const feedbackEl = section.querySelector('#tds-mq-feedback');
            const nextBtn = section.querySelector('#tds-mq-next');

            shuffledOptions.forEach(opt => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.textContent = opt;
                btn.className = 'w-full text-left p-4 bg-white border border-gray-300 rounded-lg text-sm sm:text-base font-medium text-gray-800 hover:border-gray-500 hover:bg-gray-50 transition-all';
                btn.addEventListener('click', () => {
                    const isCorrect = opt === q.a;
                    if (isCorrect) {
                        score++;
                        btn.className = 'w-full text-left p-4 rounded-lg text-sm sm:text-base font-semibold bg-green-600 border border-green-700 text-white';
                        feedbackEl.textContent = 'Correct!';
                        feedbackEl.className = 'mt-5 text-base font-bold text-green-700';
                    } else {
                        btn.className = 'w-full text-left p-4 rounded-lg text-sm sm:text-base font-semibold bg-red-600 border border-red-700 text-white';
                        feedbackEl.textContent = `Incorrect. Correct answer: ${q.a}`;
                        feedbackEl.className = 'mt-5 text-base font-bold text-red-600';
                        missed.push({ q: q.q, chosen: opt, correct: q.a });
                    }

                    optionsEl.querySelectorAll('button').forEach(b => {
                        b.disabled = true;
                        b.classList.add('cursor-not-allowed');
                        if (b.textContent === q.a && b !== btn) {
                            b.className = 'w-full text-left p-4 rounded-lg text-sm sm:text-base font-semibold bg-green-600 border border-green-700 text-white cursor-not-allowed';
                        }
                    });

                    nextBtn.classList.remove('hidden');
                });
                optionsEl.appendChild(btn);
            });

            section.querySelector('#tds-mq-cancel').addEventListener('click', renderIntro);
            nextBtn.addEventListener('click', () => {
                qIndex++;
                if (qIndex < questions.length) renderQuestion();
                else renderResults();
            });
        }

        function renderResults() {
            const total = questions.length;
            const percentage = Math.round((score / total) * 100);
            const passed = percentage >= 80;
            const statusLabel = percentage >= 90 ? 'PASSED WITH DISTINCTION' : (passed ? 'PASSED' : 'NEEDS REVIEW');
            const nowStr = new Date().toLocaleString();
            const savedName = localStorage.getItem('tds_trainee_name') || '';

            if (window.TDSProgress) {
                window.TDSProgress.saveQuizScore(portalKey, module.id, score, total);
                if (passed) {
                    window.TDSProgress.setModuleCompleted(module.url, true);
                }
            }

            const nextCta = nextModule
                ? `<a href="/${nextModule.url}" class="${portal.accentBg} font-bold px-5 py-2.5 rounded-lg text-sm transition-colors">Next Module: ${escapeHtml(nextModule.title)} &rarr;</a>`
                : `<a href="${portal.finalExamUrl}" class="bg-green-600 hover:bg-green-700 text-white font-bold px-5 py-2.5 rounded-lg text-sm transition-colors">Take Comprehensive Final Exam &rarr;</a>`;

            const missedHtml = missed.length > 0
                ? `
                    <div class="mt-6 pt-6 border-t border-gray-200">
                        <h4 class="text-base font-bold text-gray-900 mb-3">Review Missed Questions (${missed.length})</h4>
                        <div class="space-y-3">
                            ${missed.map((m, i) => `
                                <div class="p-3.5 rounded-lg bg-gray-50 border border-gray-200 text-sm">
                                    <p class="font-semibold text-gray-900">${i + 1}. ${escapeHtml(m.q)}</p>
                                    <p class="text-red-600 mt-1"><strong>Your answer:</strong> ${escapeHtml(m.chosen)}</p>
                                    <p class="text-green-700 mt-0.5"><strong>Correct answer:</strong> ${escapeHtml(m.correct)}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `
                : '';

            section.innerHTML = `
                <div class="text-center pb-6 border-b border-gray-200">
                    <span class="inline-block px-3 py-1 rounded-full text-xs font-bold ${passed ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}">${statusLabel}</span>
                    <h3 class="text-3xl font-bold text-gray-900 mt-3">${escapeHtml(module.title)} Quiz Complete!</h3>
                    <p class="text-xl mt-2 text-gray-700">You scored <strong class="${portal.accentText}">${score} / ${total} (${percentage}%)</strong></p>
                    <p class="text-sm text-gray-600 mt-2">
                        ${passed
                            ? '✓ This module has been automatically marked complete in your training progress.'
                            : 'Score 80% or higher to pass and automatically mark this module complete.'}
                    </p>
                    <div class="mt-5 flex flex-wrap justify-center gap-3">
                        <button type="button" id="tds-mq-retake" class="px-5 py-2.5 rounded-lg text-sm font-bold bg-gray-800 hover:bg-gray-900 text-white transition-colors">Retake Quiz</button>
                        ${nextCta}
                    </div>
                </div>

                <!-- Optional one-click submission to Netlify Forms (quiz-results) -->
                <div class="mt-6 bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <div class="flex flex-col sm:flex-row sm:items-end gap-3">
                        <div class="flex-1">
                            <label for="tds-mq-name" class="block text-xs font-bold text-gray-700 mb-1">Log Score with Shop Manager (optional)</label>
                            <input type="text" id="tds-mq-name" value="${escapeHtml(savedName)}" placeholder="Enter your full name..." class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-amber-500">
                        </div>
                        <button type="button" id="tds-mq-submit" class="bg-green-600 hover:bg-green-700 text-white font-bold px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors">
                            Submit Score to Manager
                        </button>
                    </div>
                    <p id="tds-mq-submit-status" class="text-xs font-semibold mt-2 hidden" role="status"></p>
                </div>

                ${missedHtml}
            `;

            section.querySelector('#tds-mq-retake').addEventListener('click', startQuiz);

            const nameInput = section.querySelector('#tds-mq-name');
            const submitBtn = section.querySelector('#tds-mq-submit');
            const statusEl = section.querySelector('#tds-mq-submit-status');

            nameInput.addEventListener('input', () => {
                localStorage.setItem('tds_trainee_name', nameInput.value.trim());
            });

            submitBtn.addEventListener('click', async () => {
                const name = nameInput.value.trim();
                if (!name) {
                    statusEl.textContent = 'Please enter your full name first.';
                    statusEl.className = 'text-xs font-semibold mt-2 text-red-600';
                    nameInput.focus();
                    return;
                }

                submitBtn.disabled = true;
                submitBtn.textContent = 'Submitting...';
                statusEl.classList.add('hidden');

                const missedText = missed.length > 0
                    ? missed.map((m, i) => `${i + 1}. ${m.q} (Answered: ${m.chosen} | Correct: ${m.correct})`).join('\n')
                    : 'None — 100% score!';

                const payload = new URLSearchParams({
                    'form-name': 'quiz-results',
                    'bot-field': '',
                    'trainee_name': name,
                    'portal': portal.portalLabel,
                    'category': `Module Quiz: ${module.title}`,
                    'score': `${score} / ${total}`,
                    'percentage': `${percentage}%`,
                    'status': statusLabel,
                    'completed_at': nowStr,
                    'missed_questions': missedText
                });

                try {
                    const res = await fetch('/__forms.html', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                        body: payload.toString()
                    });
                    if (!res.ok) throw new Error(`HTTP ${res.status}`);
                    submitBtn.textContent = '✓ Submitted';
                    submitBtn.className = 'bg-green-700 text-white font-bold px-4 py-2 rounded-lg text-sm whitespace-nowrap opacity-90 cursor-default';
                    statusEl.textContent = `✓ ${module.title} quiz score (${score}/${total} — ${percentage}%) submitted!`;
                    statusEl.className = 'text-xs font-semibold mt-2 text-green-700';
                } catch (_) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Submit Score to Manager';
                    statusEl.textContent = 'Could not submit right now. Check your connection and try again.';
                    statusEl.className = 'text-xs font-semibold mt-2 text-amber-700';
                }
            });
        }

        renderIntro();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountModuleQuiz);
    } else {
        mountModuleQuiz();
    }
})();
