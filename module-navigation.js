/**
 * TDS Training Portal Module Navigation
 *
 * Adds a sticky bottom navigation bar with:
 * - Curriculum progress indicator
 * - Previous / Next module links
 * - Quick-jump "Module Quiz" button & One-click "Mark Complete" toggle
 * - Automatic loading of per-module embedded quizzes (/quiz-data.js + /module-quiz.js)
 */
document.addEventListener('DOMContentLoaded', () => {
    const pathPrefix = '/';

    const portals = {
        technician: [
            { url: 'shop/shop_index.html', title: 'Technician Home', hasQuiz: false },
            { url: 'shop/shop_training-pathway.html', title: 'New Tech Pathway', hasQuiz: false },
            { url: 'shop/shop_tech_workflow.html', title: 'Technician SOP', hasQuiz: true },
            { url: 'shop/shop_safety.html', title: 'Safety Guide', hasQuiz: true },
            { url: 'shop/shop_chemicals.html', title: 'Chemicals Guide', hasQuiz: true },
            { url: 'shop/shop_exterior.html', title: 'Exterior Mastery', hasQuiz: true },
            { url: 'shop/shop_paint_correction.html', title: 'Paint Correction', hasQuiz: true },
            { url: 'shop/shop_ceramic_coating.html', title: 'Ceramic Coatings', hasQuiz: true },
            { url: 'shop/shop_interior.html', title: 'Interior Restoration', hasQuiz: true },
            { url: 'shop/shop_tint.html', title: 'Window Tinting Guide', hasQuiz: true },
            { url: 'shop/shop_ppf.html', title: 'PPF Installation Guide', hasQuiz: true },
            { url: 'shop/shop_vinyl_wrapping.html', title: 'Vinyl Wrapping Guide', hasQuiz: true },
            { url: 'shop/shop_quiz.html', title: 'Technician Final Exam', hasQuiz: false }
        ],
        sales: [
            { url: 'sales/sales_index.html', title: 'Sales Home', hasQuiz: false },
            { url: 'sales/sales_techniques.html', title: 'The TDS Sales Process', hasQuiz: true },
            { url: 'sales/sales_nepq_framework.html', title: 'The NEPQ Framework', hasQuiz: true },
            { url: 'sales/sales_scripts.html', title: 'Sales Scripts', hasQuiz: true },
            { url: 'sales/sales_sop.html', title: 'SOPs & Checklists', hasQuiz: true },
            { url: 'sales/sales_objection_handling.html', title: 'Diffusing Objections', hasQuiz: true },
            { url: 'sales/sales_tint.html', title: 'Selling Window Tint', hasQuiz: true },
            { url: 'sales/sales_ppf.html', title: 'Selling PPF', hasQuiz: true },
            { url: 'sales/sales_coatings.html', title: 'Selling Ceramic Coatings', hasQuiz: true },
            { url: 'sales/sales_paint_correction.html', title: 'Selling Paint Correction', hasQuiz: true },
            { url: 'sales/sales_detailing.html', title: 'Selling Detailing', hasQuiz: true },
            { url: 'sales/sales_quiz.html', title: 'Sales Final Exam', hasQuiz: false }
        ]
    };

    const currentPath = window.location.pathname;
    let currentPortalModules = [];

    if (currentPath.includes('/shop/')) {
        currentPortalModules = portals.technician;
    } else if (currentPath.includes('/sales/')) {
        currentPortalModules = portals.sales;
    }

    if (currentPortalModules.length === 0) return;

    const currentIndex = currentPortalModules.findIndex(module => currentPath.endsWith(module.url));
    if (currentIndex === -1) return;

    const currentModule = currentPortalModules[currentIndex];
    const prevModule = currentIndex > 0 ? currentPortalModules[currentIndex - 1] : null;
    const nextModule = currentIndex < currentPortalModules.length - 1 ? currentPortalModules[currentIndex + 1] : null;
    const progressPercentage = ((currentIndex + 1) / currentPortalModules.length) * 100;
    const isHomePage = currentIndex === 0;

    // Auto-load per-module embedded quiz on training module pages
    if (currentModule.hasQuiz) {
        const loadModuleQuiz = () => {
            if (!document.querySelector('script[src="/module-quiz.js"]')) {
                const mq = document.createElement('script');
                mq.src = '/module-quiz.js';
                document.head.appendChild(mq);
            }
        };
        if (window.TDS_QUIZ_DATA) {
            loadModuleQuiz();
        } else if (!document.querySelector('script[src="/quiz-data.js"]')) {
            const qd = document.createElement('script');
            qd.src = '/quiz-data.js';
            qd.onload = loadModuleQuiz;
            document.head.appendChild(qd);
        }
    }

    const navBar = document.createElement('div');
    navBar.id = 'tds-module-nav';
    navBar.className = 'no-print fixed bottom-0 left-0 w-full bg-gray-900 text-white px-4 py-3 shadow-lg z-40 border-t border-gray-800';
    navBar.innerHTML = `
        <div class="container mx-auto">
            <div class="w-full bg-gray-700 rounded-full h-1.5 mb-2">
                <div class="bg-amber-400 h-1.5 rounded-full transition-all duration-300" style="width: ${progressPercentage}%"></div>
            </div>
            <div class="flex justify-between items-center gap-2 text-xs sm:text-sm">
                <div class="w-1/3 text-left truncate">
                    ${prevModule ? `<a href="${pathPrefix}${prevModule.url}" class="hover:text-amber-400 transition-colors" title="Previous: ${prevModule.title}">&larr; <span class="hidden sm:inline">Previous: </span>${prevModule.title}</a>` : ''}
                </div>
                <div class="w-1/3 flex items-center justify-center gap-2">
                    <span class="text-gray-400 whitespace-nowrap hidden lg:inline">Module ${currentIndex + 1} of ${currentPortalModules.length}</span>
                    ${currentModule.hasQuiz ? `<a href="#tds-module-quiz" class="hidden sm:inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-gray-900 transition-colors whitespace-nowrap">Take Quiz &darr;</a>` : ''}
                    ${!isHomePage ? `<button type="button" id="tds-mark-complete-btn" class="px-3 py-1 rounded-full text-xs font-semibold transition-colors whitespace-nowrap bg-gray-700 hover:bg-gray-600 text-white">Mark Complete</button>` : `<span class="text-gray-400 whitespace-nowrap lg:hidden">Module ${currentIndex + 1}/${currentPortalModules.length}</span>`}
                </div>
                <div class="w-1/3 text-right truncate">
                    ${nextModule ? `<a href="${pathPrefix}${nextModule.url}" class="hover:text-amber-400 transition-colors" title="Next: ${nextModule.title}"><span class="hidden sm:inline">Next: </span>${nextModule.title} &rarr;</a>` : ''}
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(navBar);

    function syncCompleteButton() {
        const btn = document.getElementById('tds-mark-complete-btn');
        if (!btn) return;
        const done = window.TDSProgress ? window.TDSProgress.isModuleCompleted(currentModule.url) : false;
        if (done) {
            btn.className = 'px-3 py-1 rounded-full text-xs font-semibold transition-colors whitespace-nowrap bg-green-600 hover:bg-green-700 text-white';
            btn.innerHTML = '&#10003; Completed';
        } else {
            btn.className = 'px-3 py-1 rounded-full text-xs font-semibold transition-colors whitespace-nowrap bg-gray-700 hover:bg-amber-500 hover:text-gray-900 text-white';
            btn.textContent = 'Mark Complete';
        }
    }

    const completeBtn = document.getElementById('tds-mark-complete-btn');
    if (completeBtn) {
        completeBtn.addEventListener('click', () => {
            if (window.TDSProgress) {
                window.TDSProgress.toggleModuleCompleted(currentModule.url);
                syncCompleteButton();
            }
        });
        syncCompleteButton();
        window.addEventListener('tds-progress-updated', syncCompleteButton);
        setTimeout(syncCompleteButton, 250);
    }

    const setPadding = () => {
        const slideOutMenu = document.getElementById('slide-out-menu');
        const navBarHeight = navBar.offsetHeight;
        document.body.style.paddingBottom = `${navBarHeight}px`;
        if (slideOutMenu) {
            slideOutMenu.style.paddingBottom = `${navBarHeight + 20}px`;
        }
    };

    setTimeout(setPadding, 100);
    window.addEventListener('resize', setPadding);
});
