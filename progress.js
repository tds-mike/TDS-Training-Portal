/**
 * TDS Training Portal Progress Tracking Module
 *
 * - Tracks completed training modules per user in localStorage.
 * - Tracks best quiz scores per category in localStorage.
 * - Persists checkboxes on technician pathway pages (New Tech, Tint, PPF, Vinyl).
 * - Renders a live Training Progress dashboard widget + Completed badges on shop_index & sales_index.
 */
(function () {
    if (window.TDSProgress) return;

    const MODULES_KEY = 'tds_completed_modules_v1';
    const QUIZ_KEY = 'tds_quiz_scores_v1';

    const PORTAL_MODULES = {
        shop: [
            'shop/shop_training-pathway.html',
            'shop/shop_tech_workflow.html',
            'shop/shop_safety.html',
            'shop/shop_chemicals.html',
            'shop/shop_exterior.html',
            'shop/shop_interior.html',
            'shop/shop_paint_correction.html',
            'shop/shop_ceramic_coating.html',
            'shop/shop_tint.html',
            'shop/shop_ppf.html',
            'shop/shop_vinyl_wrapping.html',
            'shop/shop_quiz.html'
        ],
        sales: [
            'sales/sales_techniques.html',
            'sales/sales_nepq_framework.html',
            'sales/sales_scripts.html',
            'sales/sales_objection_handling.html',
            'sales/sales_sop.html',
            'sales/sales_detailing.html',
            'sales/sales_paint_correction.html',
            'sales/sales_coatings.html',
            'sales/sales_ppf.html',
            'sales/sales_tint.html',
            'sales/sales_quiz.html'
        ]
    };

    function normalizePath(path) {
        return String(path || '').replace(/^\/+/, '');
    }

    function readJSON(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (_) {
            return fallback;
        }
    }

    function writeJSON(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (_) {}
    }

    function getCompletedModules() {
        return readJSON(MODULES_KEY, {});
    }

    function isModuleCompleted(url) {
        const key = normalizePath(url);
        return Boolean(getCompletedModules()[key]);
    }

    function setModuleCompleted(url, completed) {
        const key = normalizePath(url);
        const map = getCompletedModules();
        if (completed) {
            map[key] = new Date().toISOString();
        } else {
            delete map[key];
        }
        writeJSON(MODULES_KEY, map);
        window.dispatchEvent(new CustomEvent('tds-progress-updated', { detail: { url: key, completed } }));
        return Boolean(completed);
    }

    function toggleModuleCompleted(url) {
        return setModuleCompleted(url, !isModuleCompleted(url));
    }

    function getQuizScores(portal) {
        const all = readJSON(QUIZ_KEY, {});
        return portal ? (all[portal] || {}) : all;
    }

    function saveQuizScore(portal, category, score, total) {
        const all = readJSON(QUIZ_KEY, {});
        if (!all[portal]) all[portal] = {};
        const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
        const prev = all[portal][category];
        const bestPct = prev ? Math.max(prev.bestPercentage || 0, percentage) : percentage;
        const bestScore = prev && prev.bestPercentage > percentage ? prev.bestScore : score;

        all[portal][category] = {
            lastScore: score,
            total,
            lastPercentage: percentage,
            bestScore,
            bestPercentage: bestPct,
            attempts: (prev ? prev.attempts || 0 : 0) + 1,
            updatedAt: new Date().toISOString()
        };
        writeJSON(QUIZ_KEY, all);

        // Automatically mark quiz module complete if user passed the Final Exam (>= 80%)
        if (category === 'Final Exam' && percentage >= 80) {
            setModuleCompleted(portal === 'shop' ? 'shop/shop_quiz.html' : 'sales/sales_quiz.html', true);
        }

        window.dispatchEvent(new CustomEvent('tds-progress-updated'));
        return all[portal][category];
    }

    function resetPortalProgress(portal) {
        const map = getCompletedModules();
        (PORTAL_MODULES[portal] || []).forEach(m => delete map[m]);
        writeJSON(MODULES_KEY, map);

        const quizzes = readJSON(QUIZ_KEY, {});
        delete quizzes[portal];
        writeJSON(QUIZ_KEY, quizzes);

        window.dispatchEvent(new CustomEvent('tds-progress-updated'));
    }

    function initPathwayCheckboxes() {
        const path = normalizePath(window.location.pathname);
        if (!path.includes('pathway')) return;

        const checkboxes = Array.from(document.querySelectorAll('main input[type="checkbox"]'));
        if (checkboxes.length === 0) return;

        const storageKey = `tds_pathway_checks_${path}`;
        const saved = readJSON(storageKey, {});

        checkboxes.forEach((cb, index) => {
            cb.classList.add('cursor-pointer', 'w-4', 'h-4', 'accent-amber-500');
            if (saved[index]) {
                cb.checked = true;
                if (cb.parentElement) cb.parentElement.classList.add('opacity-70');
            }
            cb.addEventListener('change', () => {
                saved[index] = cb.checked;
                writeJSON(storageKey, saved);
                if (cb.parentElement) {
                    cb.parentElement.classList.toggle('opacity-70', cb.checked);
                }
                updatePathwayBar();
            });
        });

        const main = document.querySelector('main');
        const bar = document.createElement('div');
        bar.className = 'bg-white border border-gray-200 rounded-lg shadow-sm p-4 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3';
        bar.innerHTML = `
            <div class="flex-1">
                <div class="flex justify-between text-sm font-semibold text-gray-700 mb-1.5">
                    <span>Pathway Checklist Progress</span>
                    <span id="tds-pathway-count"></span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2.5">
                    <div id="tds-pathway-fill" class="bg-green-500 h-2.5 rounded-full transition-all duration-300" style="width: 0%"></div>
                </div>
            </div>
            <button type="button" id="tds-pathway-reset" class="text-xs font-semibold text-gray-500 hover:text-red-600 px-3 py-1.5 border border-gray-300 rounded-md self-start sm:self-center">
                Reset Tasks
            </button>
        `;
        if (main && main.firstElementChild) {
            main.insertBefore(bar, main.firstElementChild.nextSibling);
        }

        function updatePathwayBar() {
            const done = checkboxes.filter(c => c.checked).length;
            const pct = Math.round((done / checkboxes.length) * 100);
            const countEl = document.getElementById('tds-pathway-count');
            const fillEl = document.getElementById('tds-pathway-fill');
            if (countEl) countEl.textContent = `${done} / ${checkboxes.length} tasks (${pct}%)`;
            if (fillEl) fillEl.style.width = `${pct}%`;
        }

        bar.querySelector('#tds-pathway-reset').addEventListener('click', () => {
            if (!confirm('Reset all checked tasks on this pathway?')) return;
            checkboxes.forEach((cb, idx) => {
                cb.checked = false;
                delete saved[idx];
                if (cb.parentElement) cb.parentElement.classList.remove('opacity-70');
            });
            writeJSON(storageKey, {});
            updatePathwayBar();
        });

        updatePathwayBar();

        // Inject Netlify Form: Request Manager Certification Sign-Off at bottom of pathway page
        if (main && !document.getElementById('tds-pathway-signoff-card')) {
            const pathwayTitle = (document.title || 'Technician Pathway').replace(/^TDS\s*[-–]\s*/, '').trim();
            const savedName = localStorage.getItem('tds_trainee_name') || '';
            const card = document.createElement('section');
            card.id = 'tds-pathway-signoff-card';
            card.className = 'no-print mt-12 bg-white border border-gray-200 rounded-xl shadow-md p-6 sm:p-8';
            card.innerHTML = `
                <h3 class="text-2xl font-bold text-gray-900 mb-2">Request Manager Certification Sign-Off</h3>
                <p class="text-sm text-gray-600 mb-5">Finished your tasks for <strong>${pathwayTitle}</strong> (or ready for a weekly hands-on check)? Submit your progress to the Shop Manager for sign-off.</p>
                <form id="tds-pathway-signoff-form" class="space-y-4">
                    <div class="grid sm:grid-cols-2 gap-4">
                        <div>
                            <label for="tds-signoff-name" class="block text-sm font-semibold text-gray-700 mb-1">Your Full Name *</label>
                            <input type="text" id="tds-signoff-name" required value="${savedName.replace(/"/g, '&quot;')}" placeholder="Enter your full name..." class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500">
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-1">Current Pathway Progress</label>
                            <input type="text" id="tds-signoff-progress-preview" readonly class="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600">
                        </div>
                    </div>
                    <div>
                        <label for="tds-signoff-notes" class="block text-sm font-semibold text-gray-700 mb-1">Notes / Ready for Hands-On Review</label>
                        <textarea id="tds-signoff-notes" rows="3" placeholder="Example: Completed Week 1-2 tasks and ready for test panel inspection..." class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500"></textarea>
                    </div>
                    <div class="flex flex-wrap items-center gap-4">
                        <button type="submit" id="tds-signoff-submit" class="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-lg text-sm transition-colors">
                            Submit Sign-Off Request
                        </button>
                        <p id="tds-signoff-status" class="text-sm font-medium hidden" role="status"></p>
                    </div>
                </form>
            `;
            main.appendChild(card);

            const previewInput = document.getElementById('tds-signoff-progress-preview');
            const syncPreview = () => {
                const done = checkboxes.filter(c => c.checked).length;
                const pct = Math.round((done / checkboxes.length) * 100);
                if (previewInput) previewInput.value = `${done} / ${checkboxes.length} tasks (${pct}%)`;
            };
            syncPreview();
            checkboxes.forEach(cb => cb.addEventListener('change', syncPreview));
            bar.querySelector('#tds-pathway-reset').addEventListener('click', () => setTimeout(syncPreview, 0));

            const signoffForm = document.getElementById('tds-pathway-signoff-form');
            const signoffName = document.getElementById('tds-signoff-name');
            const signoffNotes = document.getElementById('tds-signoff-notes');
            const signoffBtn = document.getElementById('tds-signoff-submit');
            const signoffStatus = document.getElementById('tds-signoff-status');

            signoffName.addEventListener('input', () => {
                localStorage.setItem('tds_trainee_name', signoffName.value.trim());
            });

            signoffForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const name = signoffName.value.trim();
                if (!name) return;

                signoffBtn.disabled = true;
                signoffBtn.textContent = 'Submitting...';
                signoffStatus.classList.add('hidden');

                const done = checkboxes.filter(c => c.checked).length;
                const pct = Math.round((done / checkboxes.length) * 100);

                const payload = new URLSearchParams({
                    'form-name': 'training-signoff',
                    'bot-field': '',
                    'trainee_name': name,
                    'pathway': pathwayTitle,
                    'tasks_completed': `${done} / ${checkboxes.length} (${pct}%)`,
                    'submitted_at': new Date().toLocaleString(),
                    'notes': signoffNotes.value.trim() || 'Ready for Shop Manager certification review.'
                });

                try {
                    const res = await fetch('/__forms.html', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                        body: payload.toString()
                    });
                    if (!res.ok) throw new Error(`HTTP ${res.status}`);
                    signoffStatus.textContent = '✓ Sign-off request sent to the Shop Manager!';
                    signoffStatus.className = 'text-sm font-semibold text-green-700';
                    signoffNotes.value = '';
                } catch (_) {
                    signoffStatus.textContent = 'Could not submit right now. Please check your connection and try again.';
                    signoffStatus.className = 'text-sm font-medium text-red-600';
                } finally {
                    signoffBtn.disabled = false;
                    signoffBtn.textContent = 'Submit Sign-Off Request';
                }
            });
        }
    }

    function renderPortalDashboard() {
        const path = normalizePath(window.location.pathname);
        const portal = path === 'shop/shop_index.html' ? 'shop' : (path === 'sales/sales_index.html' ? 'sales' : null);
        if (!portal) return;

        const modules = PORTAL_MODULES[portal];
        const completedMap = getCompletedModules();
        const completedCount = modules.filter(m => completedMap[m]).length;
        const pct = Math.round((completedCount / modules.length) * 100);
        const quizScores = getQuizScores(portal);
        const finalExam = quizScores['Final Exam'];

        // Render or update dashboard widget
        let widget = document.getElementById('tds-portal-progress-widget');
        if (!widget) {
            widget = document.createElement('section');
            widget.id = 'tds-portal-progress-widget';
            widget.className = 'max-w-4xl mx-auto mb-10';
            const main = document.querySelector('main');
            const firstSection = main ? main.querySelector('section') : null;
            if (main && firstSection) {
                firstSection.insertAdjacentElement('afterend', widget);
            }
        }

        const accentColor = portal === 'shop' ? 'bg-blue-600' : 'bg-amber-500';
        const finalBadge = finalExam
            ? `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${finalExam.bestPercentage >= 80 ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}">Final Exam Best: ${finalExam.bestPercentage}%</span>`
            : `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">Final Exam: Not taken yet</span>`;

        widget.innerHTML = `
            <div class="bg-white rounded-xl shadow-md border border-gray-200 p-6">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <div>
                        <h2 class="text-lg font-bold text-gray-900">Your ${portal === 'shop' ? 'Technician' : 'Sales'} Training Progress</h2>
                        <p class="text-sm text-gray-500">Mark modules complete using the bottom bar as you finish each guide.</p>
                    </div>
                    <div class="flex items-center gap-2 flex-wrap">
                        ${finalBadge}
                        ${completedCount > 0 || Object.keys(quizScores).length > 0 ? `<button type="button" id="tds-reset-portal-progress" class="text-xs font-semibold text-gray-500 hover:text-red-600 px-2.5 py-1 border border-gray-300 rounded-md">Reset Progress</button>` : ''}
                    </div>
                </div>
                <div class="flex items-center justify-between text-sm font-semibold text-gray-700 mb-1.5">
                    <span>${completedCount} of ${modules.length} modules completed</span>
                    <span>${pct}%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div class="${accentColor} h-3 rounded-full transition-all duration-300" style="width: ${pct}%"></div>
                </div>
            </div>
        `;

        const resetBtn = widget.querySelector('#tds-reset-portal-progress');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                if (confirm(`Reset all saved module progress and quiz scores for the ${portal === 'shop' ? 'Technician' : 'Sales'} portal on this device?`)) {
                    resetPortalProgress(portal);
                }
            });
        }

        // Decorate module cards with Completed badges
        document.querySelectorAll('main a.card-link').forEach(link => {
            const href = link.getAttribute('href') || '';
            const resolved = href.startsWith('/')
                ? normalizePath(href)
                : normalizePath(`${portal}/${href.replace(/^\.\//, '')}`);

            const existingBadge = link.querySelector('.tds-completed-badge');
            if (completedMap[resolved]) {
                if (!existingBadge) {
                    const badge = document.createElement('span');
                    badge.className = 'tds-completed-badge';
                    badge.innerHTML = '&#10003; Done';
                    link.appendChild(badge);
                }
            } else if (existingBadge) {
                existingBadge.remove();
            }
        });
    }

    window.TDSProgress = {
        PORTAL_MODULES,
        isModuleCompleted,
        setModuleCompleted,
        toggleModuleCompleted,
        getCompletedModules,
        getQuizScores,
        saveQuizScore,
        resetPortalProgress
    };

    function boot() {
        initPathwayCheckboxes();
        renderPortalDashboard();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }

    window.addEventListener('tds-progress-updated', renderPortalDashboard);
})();
