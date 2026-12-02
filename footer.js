/**
 * TDS Training Portal Footer Module
 *
 * Defines <main-footer> with dynamic copyright year, a smooth "Scroll to Top" button,
 * and a Netlify-powered "Ask a Question / Suggest SOP Update" modal available on every page.
 */
class MainFooter extends HTMLElement {
    connectedCallback() {
        const currentYear = new Date().getFullYear();

        this.innerHTML = `
            <style>
                #scrollTopBtn {
                    position: fixed;
                    bottom: 85px;
                    right: 20px;
                    display: none;
                    transition: opacity 0.25s, transform 0.25s;
                    opacity: 0;
                    transform: translateY(10px);
                    z-index: 40;
                }
                #scrollTopBtn.show {
                    display: block;
                    opacity: 1;
                    transform: translateY(0);
                }
            </style>
            <footer class="no-print bg-gray-900 text-gray-300 text-center p-6 mt-12">
                <div class="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 max-w-5xl">
                    <p class="text-sm">&copy; ${currentYear} The Detail Shop, LLC. All Rights Reserved.</p>
                    <button type="button" id="tds-feedback-open" class="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 border border-gray-700 hover:border-amber-400 rounded-md px-3 py-1.5 transition-colors">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
                        <span>Ask a Question / Suggest SOP Update</span>
                    </button>
                </div>
            </footer>

            <!-- Feedback / Question Modal (Netlify Form: portal-feedback) -->
            <div id="tds-feedback-modal" class="no-print fixed inset-0 z-[70] hidden items-center justify-center bg-black/60 p-4">
                <div class="bg-white text-gray-800 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border border-gray-200">
                    <div class="bg-gray-900 text-white px-5 py-4 flex items-center justify-between">
                        <div>
                            <h3 class="text-lg font-bold">Training Question or SOP Update</h3>
                            <p class="text-xs text-gray-400">Sent directly to management via the TDS Portal.</p>
                        </div>
                        <button type="button" id="tds-feedback-close" class="text-gray-400 hover:text-white p-1" aria-label="Close feedback form">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                        </button>
                    </div>
                    <form id="tds-feedback-form" class="p-5 space-y-4">
                        <div class="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label for="tds-fb-name" class="block text-xs font-bold text-gray-700 mb-1">Your Name *</label>
                                <input type="text" id="tds-fb-name" required placeholder="Full name" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500">
                            </div>
                            <div>
                                <label for="tds-fb-type" class="block text-xs font-bold text-gray-700 mb-1">Category *</label>
                                <select id="tds-fb-type" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-amber-500">
                                    <option value="Training Question">Training Question</option>
                                    <option value="SOP / Info Correction">SOP / Info Correction</option>
                                    <option value="New Topic / Script Request">New Topic / Script Request</option>
                                    <option value="Portal Bug">Portal Bug</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label for="tds-fb-details" class="block text-xs font-bold text-gray-700 mb-1">Question or Details *</label>
                            <textarea id="tds-fb-details" required rows="4" placeholder="What would you like clarified, added, or updated on this page?" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500"></textarea>
                        </div>
                        <p class="text-xs text-gray-500">Current page attached automatically: <strong id="tds-fb-page-label"></strong></p>
                        <p id="tds-fb-status" class="text-sm font-medium hidden" role="status"></p>
                        <div class="flex justify-end gap-2 pt-2">
                            <button type="button" id="tds-feedback-cancel" class="px-4 py-2 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-100">Cancel</button>
                            <button type="submit" id="tds-fb-submit" class="px-5 py-2 rounded-lg text-sm font-bold bg-amber-500 hover:bg-amber-600 text-gray-900 transition-colors">Send to Manager</button>
                        </div>
                    </form>
                </div>
            </div>

            <button id="scrollTopBtn" aria-label="Scroll to top" title="Scroll to top" class="no-print bg-amber-500 hover:bg-amber-600 text-gray-900 font-bold p-3 rounded-full shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
                </svg>
            </button>
        `;

        this.addEventListeners();
    }

    addEventListeners() {
        const scrollTopBtn = this.querySelector('#scrollTopBtn');
        if (scrollTopBtn) {
            window.addEventListener('scroll', () => {
                if (window.scrollY > 200) {
                    scrollTopBtn.classList.add('show');
                } else {
                    scrollTopBtn.classList.remove('show');
                }
            }, { passive: true });

            scrollTopBtn.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        // Feedback Modal Logic
        const openBtn = this.querySelector('#tds-feedback-open');
        const closeBtn = this.querySelector('#tds-feedback-close');
        const cancelBtn = this.querySelector('#tds-feedback-cancel');
        const modal = this.querySelector('#tds-feedback-modal');
        const form = this.querySelector('#tds-feedback-form');
        const nameInput = this.querySelector('#tds-fb-name');
        const typeInput = this.querySelector('#tds-fb-type');
        const detailsInput = this.querySelector('#tds-fb-details');
        const pageLabel = this.querySelector('#tds-fb-page-label');
        const statusEl = this.querySelector('#tds-fb-status');
        const submitBtn = this.querySelector('#tds-fb-submit');

        const openModal = () => {
            const savedName = localStorage.getItem('tds_trainee_name') || '';
            if (savedName && !nameInput.value) nameInput.value = savedName;
            pageLabel.textContent = document.title || window.location.pathname;
            statusEl.classList.add('hidden');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            (nameInput.value ? detailsInput : nameInput).focus();
        };

        const closeModal = () => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        };

        if (openBtn) openBtn.addEventListener('click', openModal);
        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) closeModal();
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
                closeModal();
            }
        });

        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const staffName = nameInput.value.trim();
                const details = detailsInput.value.trim();
                if (!staffName || !details) return;

                localStorage.setItem('tds_trainee_name', staffName);
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';
                statusEl.classList.add('hidden');

                const payload = new URLSearchParams({
                    'form-name': 'portal-feedback',
                    'bot-field': '',
                    'staff_name': staffName,
                    'request_type': typeInput.value,
                    'page_title': document.title || window.location.pathname,
                    'page_url': window.location.href,
                    'details': details
                });

                try {
                    const res = await fetch('/__forms.html', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                        body: payload.toString()
                    });
                    if (!res.ok) throw new Error(`HTTP ${res.status}`);
                    statusEl.textContent = '✓ Sent! Thank you for the feedback.';
                    statusEl.className = 'text-sm font-semibold text-green-700';
                    detailsInput.value = '';
                    setTimeout(closeModal, 1400);
                } catch (_) {
                    statusEl.textContent = 'Could not send right now. Please check your connection and try again.';
                    statusEl.className = 'text-sm font-medium text-red-600';
                } finally {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Send to Manager';
                }
            });
        }
    }
}

customElements.define('main-footer', MainFooter);
