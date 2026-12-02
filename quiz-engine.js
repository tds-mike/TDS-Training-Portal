/**
 * TDS Training Portal - Shared Quiz Engine
 *
 * Powers both shop/shop_quiz.html and sales/sales_quiz.html with:
 * - Unbiased Fisher-Yates shuffling
 * - Saved Best Scores & Passed badges on category cards (via TDSProgress)
 * - Missed Questions Review panel on completion
 * - Printable Training Completion Certificate for management sign-off
 */
window.initTDSQuiz = function initTDSQuiz({ portal, portalLabel, accentClass, allQuestions }) {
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

    function renderCategoryBadges() {
        const scores = window.TDSProgress ? window.TDSProgress.getQuizScores(portal) : {};
        document.querySelectorAll('.quiz-category-btn').forEach(button => {
            const cat = button.dataset.category;
            const record = scores[cat];
            let badge = button.querySelector('.tds-quiz-badge');
            if (!record) {
                if (badge) badge.remove();
                return;
            }
            if (!badge) {
                badge = document.createElement('div');
                badge.className = 'tds-quiz-badge mt-3 flex items-center gap-2 text-xs font-bold';
                button.appendChild(badge);
            }
            const passed = record.bestPercentage >= 80;
            const isFinal = cat === 'Final Exam';
            if (isFinal) {
                badge.className = 'tds-quiz-badge mt-3 inline-flex items-center justify-center gap-2 text-xs font-bold px-3 py-1 rounded-full bg-white/90 text-gray-900';
            } else {
                badge.className = `tds-quiz-badge mt-3 inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full ${passed ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`;
            }
            badge.innerHTML = `${passed ? '&#10003; Passed' : 'In Progress'} &bull; Best: ${record.bestPercentage}% (${record.bestScore}/${record.total})`;
        });
    }

    // Add a subtle "Back to Categories" button inside the quiz header if not present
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
            renderCategoryBadges();
        });
        quizHeader.appendChild(quitBtn);
    }

    document.querySelectorAll('.quiz-category-btn').forEach(button => {
        button.addEventListener('click', () => {
            currentCategory = button.dataset.category;
            startQuiz(currentCategory);
        });
    });

    function startQuiz(category) {
        currentQuestionIndex = 0;
        score = 0;
        missedQuestions = [];

        if (category === 'Final Exam') {
            const all = [];
            for (const key in allQuestions) {
                all.push(...allQuestions[key]);
            }
            currentQuestions = shuffle(all).slice(0, 25);
        } else {
            currentQuestions = shuffle(allQuestions[category] || []);
        }

        categorySelection.classList.add('hidden');
        resultsContainer.classList.add('hidden');
        quizContainer.classList.remove('hidden');

        document.getElementById('quiz-title').textContent = category;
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

        if (window.TDSProgress) {
            window.TDSProgress.saveQuizScore(portal, currentCategory, score, total);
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
            resultsMessage.textContent = `Great job (${percentage}%)! You passed this module.`;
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

        // Render Missed Questions Review & Printable Certificate inside resultsContainer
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
                    <h4 class="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">Certificate of Quiz Completion</h4>
                    <p class="text-sm text-gray-600 mt-4">This certifies that</p>
                    <p id="tds-cert-name-display" class="text-2xl font-bold text-gray-900 border-b-2 border-gray-300 inline-block px-8 py-1 mt-1">${escapeHtml(savedName || '__________________________')}</p>
                    <p class="text-sm text-gray-600 mt-4">completed the <strong>${escapeHtml(portalLabel)} &mdash; ${escapeHtml(currentCategory)}</strong> assessment with a score of:</p>
                    <p class="text-3xl font-extrabold mt-2 text-gray-900">${score} / ${total} (${percentage}%)</p>
                    <span class="inline-block mt-3 px-3 py-1 rounded-full text-xs font-bold ${percentage >= 80 ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}">${statusLabel}</span>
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

        renderCategoryBadges();
    }

    document.getElementById('retake-quiz-btn').addEventListener('click', () => {
        startQuiz(currentCategory);
    });

    document.getElementById('back-to-categories-btn').addEventListener('click', () => {
        resultsContainer.classList.add('hidden');
        categorySelection.classList.remove('hidden');
        renderCategoryBadges();
    });

    // Render saved scores on initial load (and after progress.js initializes)
    renderCategoryBadges();
    setTimeout(renderCategoryBadges, 250);
    window.addEventListener('tds-progress-updated', renderCategoryBadges);
};
