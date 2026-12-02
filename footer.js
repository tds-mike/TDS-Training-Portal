/**
 * TDS Training Portal Footer Module
 *
 * Defines <main-footer> with dynamic copyright year and a smooth "Scroll to Top" button.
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
            <footer class="bg-gray-900 text-gray-300 text-center p-6 mt-12">
                <p class="text-sm">&copy; ${currentYear} The Detail Shop, LLC. All Rights Reserved.</p>
            </footer>
            <button id="scrollTopBtn" aria-label="Scroll to top" title="Scroll to top" class="bg-amber-500 hover:bg-amber-600 text-gray-900 font-bold p-3 rounded-full shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
                </svg>
            </button>
        `;

        this.addEventListeners();
    }

    addEventListeners() {
        const scrollTopBtn = this.querySelector('#scrollTopBtn');
        if (!scrollTopBtn) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 200) {
                scrollTopBtn.classList.add('show');
            } else {
                scrollTopBtn.classList.remove('show');
            }
        }, { passive: true });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

customElements.define('main-footer', MainFooter);
