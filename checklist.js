/**
 * TDS Training Portal - Interactive Bay Checklists Controller
 *
 * Upgrades all printable checklist pages in /checklists/ with:
 * - Tappable checkboxes for shop tablets/phones with localStorage persistence per checklist
 * - Editable Customer / Vehicle / Date header fields (printable!)
 * - Non-printable top toolbar with Back link, live completion counter, Reset, and Print button
 * - Optional ?print=1 auto-print support
 */
(function () {
    document.addEventListener('DOMContentLoaded', () => {
        const items = Array.from(document.querySelectorAll('.checklist-item'));
        if (items.length === 0) return;

        const pageKey = `tds_checklist_state_${window.location.pathname}`;
        let state = { checked: {}, meta: {} };

        try {
            const raw = localStorage.getItem(pageKey);
            if (raw) state = JSON.parse(raw);
            if (!state.checked) state.checked = {};
            if (!state.meta) state.meta = {};
        } catch (_) {}

        function saveState() {
            try {
                localStorage.setItem(pageKey, JSON.stringify(state));
            } catch (_) {}
        }

        // Inject non-printable action toolbar at the top
        const toolbar = document.createElement('div');
        toolbar.className = 'no-print sticky top-0 z-40 bg-gray-900 text-white px-4 py-3 -mx-8 -mt-8 mb-8 shadow-md flex flex-wrap items-center justify-between gap-3';
        toolbar.innerHTML = `
            <div class="flex items-center gap-3">
                <a href="/checklists/checklist_index.html" class="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-200 hover:text-amber-400 transition-colors">
                    &larr; Checklists Hub
                </a>
                <span class="text-gray-600">|</span>
                <span id="tds-cl-progress" class="text-xs sm:text-sm font-semibold px-2.5 py-1 rounded-full bg-gray-800 text-amber-400"></span>
            </div>
            <div class="flex items-center gap-2">
                <button type="button" id="tds-cl-reset" class="px-3 py-1.5 rounded-md text-xs sm:text-sm font-semibold bg-gray-700 hover:bg-red-600 text-white transition-colors">
                    Reset
                </button>
                <button type="button" id="tds-cl-print" class="px-4 py-1.5 rounded-md text-xs sm:text-sm font-bold bg-amber-500 hover:bg-amber-400 text-gray-900 transition-colors">
                    Print Checklist
                </button>
            </div>
        `;
        document.body.insertBefore(toolbar, document.body.firstChild);

        const progressEl = document.getElementById('tds-cl-progress');

        function updateProgress() {
            const done = items.filter((_, i) => Boolean(state.checked[i])).length;
            const pct = Math.round((done / items.length) * 100);
            progressEl.textContent = `${done} / ${items.length} checked (${pct}%)`;
            if (done === items.length) {
                progressEl.className = 'text-xs sm:text-sm font-semibold px-2.5 py-1 rounded-full bg-green-600 text-white';
            } else {
                progressEl.className = 'text-xs sm:text-sm font-semibold px-2.5 py-1 rounded-full bg-gray-800 text-amber-400';
            }
        }

        // Make Customer / Vehicle / Date placeholders editable inline inputs
        const todayStr = new Date().toLocaleDateString();
        document.querySelectorAll('div').forEach(div => {
            if (div.children.length === 1 && div.firstElementChild.tagName === 'STRONG') {
                const label = div.firstElementChild.textContent.trim();
                if (/^(Customer|Vehicle|Date):?$/i.test(label) && div.textContent.includes('___')) {
                    const fieldKey = label.replace(':', '').toLowerCase();
                    const defaultVal = state.meta[fieldKey] || (fieldKey === 'date' ? todayStr : '');
                    div.innerHTML = `<strong>${label}</strong> <input type="text" data-meta="${fieldKey}" value="${defaultVal.replace(/"/g, '&quot;')}" placeholder="Enter ${fieldKey}..." class="border-b border-gray-400 bg-transparent px-1 py-0.5 text-sm text-gray-900 focus:outline-none focus:border-amber-500 w-40 sm:w-44">`;
                    const input = div.querySelector('input');
                    input.addEventListener('input', () => {
                        state.meta[fieldKey] = input.value;
                        saveState();
                    });
                }
            }
        });

        // Make every checklist item tappable/clickable
        items.forEach((item, index) => {
            item.classList.add('interactive-item');
            item.setAttribute('role', 'checkbox');
            item.setAttribute('tabindex', '0');

            const applyChecked = (checked) => {
                item.classList.toggle('is-checked', checked);
                item.setAttribute('aria-checked', String(checked));
            };

            applyChecked(Boolean(state.checked[index]));

            const toggle = () => {
                const next = !state.checked[index];
                state.checked[index] = next;
                applyChecked(next);
                saveState();
                updateProgress();
            };

            item.addEventListener('click', toggle);
            item.addEventListener('keydown', (e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    toggle();
                }
            });
        });

        document.getElementById('tds-cl-print').addEventListener('click', () => {
            window.print();
        });

        document.getElementById('tds-cl-reset').addEventListener('click', () => {
            if (!confirm('Clear all checkmarks and job fields on this checklist?')) return;
            state = { checked: {}, meta: {} };
            saveState();
            items.forEach(item => {
                item.classList.remove('is-checked');
                item.setAttribute('aria-checked', 'false');
            });
            document.querySelectorAll('input[data-meta]').forEach(inp => {
                inp.value = inp.dataset.meta === 'date' ? todayStr : '';
            });
            updateProgress();
        });

        updateProgress();

        // Optional instant print when explicitly requested via ?print=1
        if (new URLSearchParams(window.location.search).get('print') === '1') {
            setTimeout(() => window.print(), 300);
        }
    });
})();
