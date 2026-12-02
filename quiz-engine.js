/**
 * TDS Training Portal - Shared Quiz & Final Exam Hub Engine
 *
 * Powers /shop/shop_quiz.html and /sales/sales_quiz.html using window.TDS_QUIZ_DATA:
 * - Renders a live "Module Readiness" progress tracker (X of 10 module quizzes passed)
 * - Renders all 10 individual module quizzes + the 25-question Comprehensive Final Exam
 * - Unbiased Fisher-Yates shuffling for questions & answer choices
 * - Syncs best scores & auto-completes modules in TDSProgress
 * - Missed Questions Review, Printable Certificate, and Netlify Forms submission (quiz-results)
 */
window.initTDSQuizHub = function initTDSQuizHub(portalKey) {
    const portalData = window.TDS_QUIZ_DATA && window.TDS_QUIZ_DATA[portalKey];
    if (!portalData) return;

    const portal = portalKey;
    const portalLabel = portalData.portalLabel;
    const accentClass = portalData.accentBg;
    const modules = portalData.modules;

    // Build lookup map by module id
    const allQuestions = {};
    const moduleById = {};
    modules.forEach(m => {
        allQuestions[m.id] = m.questions;
        moduleById[m.id] = m;
    });

    const categorySelection = document.getElementById('category-selection');
    const quizContainer = document.getElementById('quiz-container');
    const resultsContainer = document.getElementById('results-container');

    let currentQuestions = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let currentCategory = '';
    let missedQuestions = [];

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

    function renderHub() {
        const scores = window.TDSProgress ? window.TDSProgress.getQuizScores(portal) : {};
        const passedModulesCount = modules.filter(m => scores[m.id] && scores[m.id].bestPercentage >= 80).length;
        const readinessPct = Math.round((passedModulesCount / modules.length) * 100);
        const finalRecord = scores['Final Exam'];
        const finalPassed = finalRecord && finalRecord.bestPercentage >= 80;
        const totalPool = modules.reduce((sum, m) => sum + m.questions.length, 0);

        const finalBannerClass = portal === 'shop'
            ? 'bg-blue-600 hover:bg-blue-700 border-blue-700 text-white'
            : 'bg-amber-400 hover:bg-amber-500 border-amber-500 text-gray-900';
        const finalSubClass = portal === 'shop' ? 'text-blue-100' : 'text-gray-800';

        categorySelection.innerHTML = `
            <!-- Readiness Summary -->
            <div class="mb-8 p-5 rounded-xl bg-gray-50 border border-gray-200">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <div>
                        <h3 class="text-lg font-bold text-gray-900">Final Exam Readiness</h3>
                        <p class="text-sm text-gray-600">Pass each module quiz (80%+) directly inside the training guides or below, then take the Comprehensive Final Exam.</p>
                    </div>
                    <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${passedModulesCount === modules.length ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-800'}">
                        ${passedModulesCount} / ${modules.length} Module Quizzes Passed
                    </span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                    <div class="${portalData.accentBar} h-2.5 rounded-full transition-all duration-300" style="width: ${readinessPct}%"></div>
                </div>
            </div>

            <!-- Individual Module Quizzes -->
            <h3 class="text-xl font-bold text-gray-900 mb-4">Step 1: Individual Module Quizzes (${modules.length} Modules)</h3>
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
                ${modules.map((m, idx) => {
                    const rec = scores[m.id];
                    const passed = rec && rec.bestPercentage >= 80;
                    const badge = rec
                        ? `<div class="mt-3 inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full ${passed ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}">${passed ? '&#10003; Passed' : 'In Progress'} &bull; Best: ${rec.bestPercentage}% (${rec.bestScore}/${rec.total})</div>`
                        : `<div class="mt-3 inline-flex items-center text-xs font-semibold text-gray-500">${m.questions.length} questions &bull; Not taken yet</div>`;
                    return `
                        <button type="button" data-category="${escapeHtml(m.id)}" class="quiz-category-btn text-left p-5 rounded-lg border transition-all hover:shadow-md ${m.cardClass}">
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-xs font-bold uppercase tracking-wider text-gray-400">Module ${idx + 1}</span>
                            </div>
                            <h4 class="font-bold text-lg mt-1 ${m.titleClass}">${escapeHtml(m.title)}</h4>
                            <p class="text-xs text-gray-600 mt-1">${escapeHtml(m.subtitle)}</p>
                            ${badge}
                        </button>
                    `;
                }).join('')}
            </div>

            <!-- Step 2: Comprehensive Final Exam -->
            <h3 class="text-xl font-bold text-gray-900 mb-4">Step 2: Certification Final Exam</h3>
            <button type="button" data-category="Final Exam" class="quiz-category-btn w-full text-center p-7 rounded-xl border shadow-md transition-all ${finalBannerClass}">
                <h4 class="font-extrabold text-2xl sm:text-3xl">Comprehensive ${portal === 'shop' ? 'Technician' : 'Sales'} Final Exam</h4>
                <p class="text-sm sm:text-base mt-2 ${finalSubClass}">
                    A randomized 25-question certification exam drawn from all ${modules.length} modules (${totalPool}-question bank). Pass with 80%+ and submit directly to management.
                </p>
                ${finalRecord
                    ? `<div class="mt-4 inline-flex items-center gap-2 text-xs font-bold px-3.5 py-1.5 rounded-full bg-white text-gray-900 shadow-sm">${finalPassed ? '&#10003; Certified' : 'In Progress'} &bull; Best Score: ${finalRecord.bestPercentage}% (${finalRecord.bestScore}/${finalRecord.total})</div>`
                    : `<div class="mt-4 inline-flex items-center text-xs font-bold px-3.5 py-1.5 rounded-full bg-white/20">Click to Begin Final Exam &rarr;</div>`
                }
            </button>
        `;

        categorySelection.querySelectorAll('.quiz-category-btn').forEach(button => {
            button.addEventListener('click', () => {
                currentCategory = button.dataset.category;
                startQuiz(currentCategory);
            });
        });
    }

    // Add "Exit Quiz" button inside quiz header
    const quizHeader = document.getElementById('quiz-header');
    if (quizHeader && !document.getElementById('tds-quit-quiz-btn')) {
        const quitBtn = document.createElement('button');
        quitBtn.id = 'tds-quit-quiz-btn';
        quitBtn.type = 'button';
        quitBtn.className = 'text-xs font-semibold text-gray-500 hover:text-gray-900 border border-gray-300 rounded-md px-2.5 py-1';
        quitBtn.textContent = 'Exit Quiz';
        quitBtn.addEventListener('click', () => {
            quizContainer.classList.add('hidden');
            resultsContainer.classList.add('hidden');
            categorySelection.classList.remove('hidden');
            renderHub();
        });
        quizHeader.appendChild(quitBtn);
    }

    function startQuiz(category) {
        currentQuestionIndex = 0;
        score = 0;
        missedQuestions = [];

        if (category === 'Final Exam') {
            // Pull balanced coverage: at least 2 questions per module first, then fill to 25 from remaining pool
            const picked = [];
            const remainder = [];
            modules.forEach(m => {
                const shuffledMod = shuffle(m.questions);
                picked.push(...shuffledMod.slice(0, 2));
                remainder.push(...shuffledMod.slice(2));
            });
            const needed = Math.max(0, 25 - picked.length);
            currentQuestions = shuffle([...picked, ...shuffle(remainder).slice(0, needed)]);
        } else {
            currentQuestions = shuffle(allQuestions[category] || []);
        }

        categorySelection.classList.add('hidden');
        resultsContainer.classList.add('hidden');
        quizContainer.classList.remove('hidden');

        document.getElementById('quiz-title').textContent =
            category === 'Final Exam' ? `Comprehensive ${portal === 'shop' ? 'Technician' : 'Sales'} Final Exam` : `${category} Quiz`;
        displayQuestion();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function displayQuestion() {
        const question = currentQuestions[currentQuestionIndex];
        document.getElementById('question-text').textContent = question.q;

        const optionsContainer = document.getElementById('options-container');
        optionsContainer.innerHTML = '';

        const shuffledOptions = shuffle(question.o);
        shuffledOptions.forEach(option => {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = option;
            button.classList.add('quiz-option', 'w-full', 'text-left', 'p-4', 'bg-white', 'border', 'rounded-lg');
            button.addEventListener('click', selectAnswer);
            optionsContainer.appendChild(button);
        });

        updateProgress();
        document.getElementById('next-question-btn').classList.add('hidden');
        document.getElementById('feedback-text').textContent = '';
    }

    function selectAnswer(e) {
        const selectedButton = e.target;
        const selectedAnswer = selectedButton.textContent;
        const question = currentQuestions[currentQuestionIndex];
        const correctAnswer = question.a;
        const feedbackText = document.getElementById('feedback-text');

        if (selectedAnswer === correctAnswer) {
            score++;
            selectedButton.classList.add('correct');
            feedbackText.textContent = 'Correct!';
            feedbackText.style.color = '#16a34a';
        } else {
            selectedButton.classList.add('incorrect');
            feedbackText.textContent = `Incorrect. The correct answer is: ${correctAnswer}`;
            feedbackText.style.color = '#dc2626';
            missedQuestions.push({
                q: question.q,
                chosen: selectedAnswer,
                correct: correctAnswer
            });
        }

        document.querySelectorAll('.quiz-option').forEach(button => {
            button.disabled = true;
            if (button.textContent === correctAnswer && !button.classList.contains('correct')) {
                button.classList.add('correct');
            }
        });

        const nextBtn = document.getElementById('next-question-btn');
        nextBtn.textContent = currentQuestionIndex === currentQuestions.length - 1 ? 'View Results' : 'Next Question';
        nextBtn.classList.remove('hidden');
    }

    function updateProgress() {
        const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
        document.getElementById('quiz-progress-bar').style.width = `${progress}%`;
        document.getElementById('quiz-progress-text').textContent = `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;
    }

    document.getElementById('next-question-btn').addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < currentQuestions.length) {
            displayQuestion();
        } else {
            showResults();
        }
    });

    function showResults() {
        quizContainer.classList.add('hidden');
        resultsContainer.classList.remove('hidden');

        const total = currentQuestions.length;
        const percentage = Math.round((score / total) * 100);
        const passed = percentage >= 80;

        if (window.TDSProgress) {
            window.TDSProgress.saveQuizScore(portal, currentCategory, score, total);
            // If passing an individual module quiz from the hub, also mark that module Complete!
            if (passed && moduleById[currentCategory]) {
                window.TDSProgress.setModuleCompleted(moduleById[currentCategory].url, true);
            }
        }

        document.getElementById('score').textContent = score;
        document.getElementById('total-questions').textContent = total;

        const resultsMessage = document.getElementById('results-message');
        let statusLabel = '';
        if (percentage >= 90) {
            resultsMessage.textContent = `Excellent work (${percentage}%)! You've mastered this subject.`;
            resultsMessage.style.color = '#16a34a';
            statusLabel = 'PASSED WITH DISTINCTION';
        } else if (percentage >= 80) {
            resultsMessage.textContent = `Great job (${percentage}%)! You passed this assessment.`;
            resultsMessage.style.color = '#16a34a';
            statusLabel = 'PASSED';
        } else if (percentage >= 70) {
            resultsMessage.textContent = `Close (${percentage}%)! Review the missed questions below and aim for 80%+ to pass.`;
            resultsMessage.style.color = '#ca8a04';
            statusLabel = 'NEEDS REVIEW';
        } else {
            resultsMessage.textContent = `Good effort (${percentage}%). Review the training materials and missed questions below, then try again.`;
            resultsMessage.style.color = '#dc2626';
            statusLabel = 'NEEDS REVIEW';
        }

        let extras = document.getElementById('tds-quiz-extras');
        if (!extras) {
            extras = document.createElement('div');
            extras.id = 'tds-quiz-extras';
            extras.className = 'mt-8 text-left space-y-6';
            resultsContainer.appendChild(extras);
        }

        const nowStr = new Date().toLocaleString();
        const savedName = localStorage.getItem('tds_trainee_name') || '';

        const missedHtml = missedQuestions.length > 0
            ? `
                <div class="no-print bg-white p-6 rounded-lg shadow-md border border-red-100">
                    <h4 class="text-xl font-bold text-gray-900 mb-4">Review Missed Questions (${missedQuestions.length})</h4>
                    <div class="space-y-4">
                        ${missedQuestions.map((m, idx) => `
                            <div class="p-4 rounded-lg bg-gray-50 border border-gray-200">
                                <p class="font-semibold text-gray-900">${idx + 1}. ${escapeHtml(m.q)}</p>
                                <p class="text-sm text-red-600 mt-1"><strong>Your answer:</strong> ${escapeHtml(m.chosen)}</p>
                                <p class="text-sm text-green-700 mt-0.5"><strong>Correct answer:</strong> ${escapeHtml(m.correct)}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `
            : `
                <div class="no-print bg-green-50 border border-green-200 p-5 rounded-lg text-center text-green-800 font-semibold">
                    Perfect score! Zero missed questions.
                </div>
            `;

        const certHtml = `
            <div class="bg-white p-6 sm:p-8 rounded-lg shadow-md border-2 border-gray-800" id="tds-certificate-card">
                <div class="no-print pb-6 mb-6 border-b border-gray-200">
                    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div class="flex-1">
                            <label for="tds-trainee-name" class="block text-sm font-bold text-gray-700 mb-1">Trainee Full Name (required to submit to Shop Manager or print certificate)</label>
                            <input type="text" id="tds-trainee-name" value="${escapeHtml(savedName)}" placeholder="Enter your full name..." class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500">
                        </div>
                        <div class="flex flex-wrap items-center gap-2">
                            <button type="button" id="tds-submit-quiz-btn" class="bg-green-600 hover:bg-green-700 text-white font-bold px-5 py-2.5 rounded-lg text-sm whitespace-nowrap shadow-sm transition-colors">
                                Submit Results to Manager
                            </button>
                            <button type="button" id="tds-print-cert-btn" class="${accentClass} font-bold px-5 py-2.5 rounded-lg text-sm whitespace-nowrap shadow-sm transition-colors">
                                Print / Save Certificate
                            </button>
                        </div>
                    </div>
                    <p id="tds-quiz-submit-status" class="text-sm font-medium mt-3 hidden" role="status"></p>
                </div>

                <div class="text-center py-4">
                    <img src="/tds-white-w-outline-blk-small.png" alt="The Detail Shop" class="h-12 mx-auto mb-3">
                    <p class="text-xs font-bold uppercase tracking-widest text-gray-500">The Detail Shop &bull; Official Training Record</p>
                    <h4 class="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">Certificate of ${currentCategory === 'Final Exam' ? 'Final Exam' : 'Quiz'} Completion</h4>
                    <p class="text-sm text-gray-600 mt-4">This certifies that</p>
                    <p id="tds-cert-name-display" class="text-2xl font-bold text-gray-900 border-b-2 border-gray-300 inline-block px-8 py-1 mt-1">${escapeHtml(savedName || '__________________________')}</p>
                    <p class="text-sm text-gray-600 mt-4">completed the <strong>${escapeHtml(portalLabel)} &mdash; ${escapeHtml(currentCategory)}</strong> assessment with a score of:</p>
                    <p class="text-3xl font-extrabold mt-2 text-gray-900">${score} / ${total} (${percentage}%)</p>
                    <span class="inline-block mt-3 px-3 py-1 rounded-full text-xs font-bold ${passed ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}">${statusLabel}</span>
                    <div class="grid grid-cols-2 gap-6 mt-8 pt-6 border-t border-gray-200 text-xs text-gray-600 max-w-md mx-auto">
                        <div>
                            <p class="font-semibold text-gray-800">${escapeHtml(nowStr)}</p>
                            <p class="mt-1 border-t border-gray-300 pt-1">Date &amp; Time Completed</p>
                        </div>
                        <div>
                            <p class="font-semibold text-gray-800">&nbsp;</p>
                            <p class="mt-1 border-t border-gray-300 pt-1">Shop Manager Sign-Off</p>
                        </div>
                    </div>
                </div>
            </div>
        `;

        extras.innerHTML = missedHtml + certHtml;

        const nameInput = document.getElementById('tds-trainee-name');
        const nameDisplay = document.getElementById('tds-cert-name-display');
        const submitBtn = document.getElementById('tds-submit-quiz-btn');
        const submitStatus = document.getElementById('tds-quiz-submit-status');

        nameInput.addEventListener('input', () => {
            const val = nameInput.value.trim();
            localStorage.setItem('tds_trainee_name', val);
            nameDisplay.textContent = val || '__________________________';
        });

        submitBtn.addEventListener('click', async () => {
            const traineeName = nameInput.value.trim();
            if (!traineeName) {
                submitStatus.textContent = 'Please enter your full name above before submitting.';
                submitStatus.className = 'text-sm font-medium mt-3 text-red-600';
                nameInput.focus();
                return;
            }

            submitBtn.disabled = true;
            submitBtn.textContent = 'Submitting...';
            submitStatus.classList.add('hidden');

            const missedSummary = missedQuestions.length > 0
                ? missedQuestions.map((m, i) => `${i + 1}. ${m.q} (Answered: ${m.chosen} | Correct: ${m.correct})`).join('\n')
                : 'None — 100% score!';

            const payload = new URLSearchParams({
                'form-name': 'quiz-results',
                'bot-field': '',
                'trainee_name': traineeName,
                'portal': portalLabel,
                'category': currentCategory,
                'score': `${score} / ${total}`,
                'percentage': `${percentage}%`,
                'status': statusLabel,
                'completed_at': nowStr,
                'missed_questions': missedSummary
            });

            try {
                const res = await fetch('/__forms.html', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: payload.toString()
                });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                submitBtn.textContent = '✓ Submitted';
                submitBtn.className = 'bg-green-700 text-white font-bold px-5 py-2.5 rounded-lg text-sm whitespace-nowrap opacity-90 cursor-default';
                submitStatus.textContent = `✓ Results for ${traineeName} (${score}/${total} — ${percentage}%) have been sent to management!`;
                submitStatus.className = 'text-sm font-semibold mt-3 text-green-700';
            } catch (_) {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Submit Results to Manager';
                submitStatus.textContent = 'Could not submit online right now (offline or local preview). You can still click "Print / Save Certificate" to share your score.';
                submitStatus.className = 'text-sm font-medium mt-3 text-amber-700';
            }
        });

        document.getElementById('tds-print-cert-btn').addEventListener('click', () => {
            window.print();
        });
    }

    document.getElementById('retake-quiz-btn').addEventListener('click', () => {
        startQuiz(currentCategory);
    });

    document.getElementById('back-to-categories-btn').addEventListener('click', () => {
        resultsContainer.classList.add('hidden');
        categorySelection.classList.remove('hidden');
        renderHub();
    });

    renderHub();
    setTimeout(renderHub, 250);
    window.addEventListener('tds-progress-updated', () => {
        if (!categorySelection.classList.contains('hidden')) renderHub();
    });
};
