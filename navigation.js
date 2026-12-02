/**
 * TDS Training Portal Navigation Module
 * Version 4.0 - Complete Nav Links, Scrollable Dropdowns, Global Search (Ctrl+K),
 * Log Out Button, and Automatic Progress Tracker Loading.
 */
(function () {
    function loadScriptOnce(src) {
        if (document.querySelector(`script[src="${src}"]`)) return;
        const s = document.createElement('script');
        s.src = src;
        s.defer = true;
        document.head.appendChild(s);
    }

    // Load shared progress tracker and search index automatically on every portal page
    loadScriptOnce('/progress.js');
    loadScriptOnce('/search-index.js');
})();

class MainHeader extends HTMLElement {
    connectedCallback() {
        const pathPrefix = '/';
        const currentPath = window.location.pathname;

        const allLinks = {
            "Technician Portal": {
                "Start Here": [
                    { href: 'shop/shop_index.html', text: 'Technician Home' },
                    { href: 'shop/shop_training-pathway.html', text: 'New Technician Pathway' }
                ],
                "Foundational Knowledge": [
                    { href: 'shop/shop_tech_workflow.html', text: 'Technician SOP' },
                    { href: 'shop/shop_safety.html', text: 'Safety Guide' },
                    { href: 'shop/shop_chemicals.html', text: 'Chemicals Guide' }
                ],
                "Core Detailing Skills": [
                    { href: 'shop/shop_exterior.html', text: 'Exterior Mastery' },
                    { href: 'shop/shop_interior.html', text: 'Interior Restoration' },
                    { href: 'shop/shop_paint_correction.html', text: 'Paint Correction Guide' },
                    { href: 'shop/shop_ceramic_coating.html', text: 'Ceramic Coating Guide' }
                ],
                "Window Tinting": [
                    { href: 'shop/shop_tint.html', text: 'Installation Guide' },
                    { href: 'shop/shop_tint_pathway.html', text: 'Training Pathway' }
                ],
                "Paint Protection Film": [
                    { href: 'shop/shop_ppf.html', text: 'Installation Guide' },
                    { href: 'shop/shop_ppf_pathway.html', text: 'Training Pathway' }
                ],
                "Vinyl Wrapping": [
                    { href: 'shop/shop_vinyl_wrapping.html', text: 'Installation Guide' },
                    { href: 'shop/shop_vinyl_pathway.html', text: 'Training Pathway' }
                ],
                "Resources & Certification": [
                    { href: 'checklists/checklist_index.html', text: 'Printable Checklists Hub' },
                    { href: 'shop/shop_quiz.html', text: 'Technician Quiz' }
                ]
            },
            "Sales Portal": {
                "Getting Started": [
                    { href: 'sales/sales_index.html', text: 'Sales Home' },
                    { href: 'sales/sales_sop.html', text: 'Sales SOP & Checklists' }
                ],
                "Sales Methodology": [
                    { href: 'sales/sales_techniques.html', text: 'The TDS Sales Process' },
                    { href: 'sales/sales_nepq_framework.html', text: 'The NEPQ Framework' },
                    { href: 'sales/sales_objection_handling.html', text: 'Diffusing Objections' },
                    { href: 'sales/sales_scripts.html', text: 'Sales Scripts Overview' }
                ],
                "Execution Playbooks": [
                    { href: 'sales/scripts/scripts_tint.html', text: 'Tint Sales Playbook' },
                    { href: 'sales/scripts/scripts_ppf.html', text: 'PPF Sales Playbook' },
                    { href: 'sales/scripts/scripts_coatings.html', text: 'Coating Sales Playbook' },
                    { href: 'sales/scripts/scripts_detailing.html', text: 'Detailing Sales Playbook' }
                ],
                "Product Knowledge": [
                    { href: 'sales/sales_tint.html', text: 'Selling Window Tint' },
                    { href: 'sales/sales_ppf.html', text: 'Selling PPF' },
                    { href: 'sales/sales_coatings.html', text: 'Selling Ceramic Coatings' },
                    { href: 'sales/sales_paint_correction.html', text: 'Selling Paint Correction' },
                    { href: 'sales/sales_detailing.html', text: 'Selling Detailing' }
                ],
                "Testing": [
                    { href: 'sales/sales_quiz.html', text: 'Sales Quiz' }
                ]
            }
        };

        const isActive = (rootRelativeHref) => currentPath.endsWith(rootRelativeHref);
        const isAuthed = () => (window.TDSAuth ? window.TDSAuth.isAuthenticated() : true);

        const createSlideOutNav = () => {
            let html = ``;
            for (const portal in allLinks) {
                const portalData = allLinks[portal];
                const isCurrentPortal = Object.values(portalData).flat().some(link => isActive(pathPrefix + link.href));

                html += `<div class="mb-2">`;
                html += `<button type="button" class="accordion-toggle w-full text-left p-3 rounded-md text-lg font-semibold flex justify-between items-center ${isCurrentPortal ? 'bg-gray-700' : ''} text-white hover:bg-gray-700">
                            <span>${portal}</span>
                            <svg class="w-5 h-5 transform transition-transform ${isCurrentPortal ? 'rotate-180' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                         </button>`;
                html += `<div class="accordion-content overflow-hidden transition-all duration-300 ease-in-out" style="padding-left: 0.75rem; max-height: ${isCurrentPortal ? '2000px' : '0px'};">`;

                for (const category in portalData) {
                    html += `<h3 class="text-xs font-semibold text-gray-400 uppercase tracking-wider mt-4">${category}</h3>`;
                    html += '<div class="mt-1.5 space-y-1">';
                    portalData[category].forEach(link => {
                        const activeClass = isActive(pathPrefix + link.href) ? 'bg-amber-500 text-gray-900 font-semibold' : 'text-gray-200 hover:bg-gray-800';
                        html += `<a href="${pathPrefix}${link.href}" class="block px-2.5 py-2 rounded-md text-sm ${activeClass}">${link.text}</a>`;
                    });
                    html += `</div>`;
                }
                html += `</div></div>`;
            }
            return html;
        };

        const createDesktopDropdown = (portalName, alignment = 'left-0') => {
            const portalData = allLinks[portalName];
            let html = `<div class="dropdown-menu absolute ${alignment} mt-2 bg-gray-800 text-white rounded-lg shadow-xl border border-gray-700 py-2 w-64 max-h-[75vh] overflow-y-auto z-50">`;
            for (const category in portalData) {
                html += `<h3 class="px-4 pt-3 pb-1 text-xs font-semibold text-amber-400 uppercase tracking-wider">${category}</h3>`;
                portalData[category].forEach(link => {
                    const activeClass = isActive(pathPrefix + link.href) ? 'bg-amber-500 text-gray-900 font-semibold' : 'text-gray-200 hover:bg-gray-700';
                    html += `<a href="${pathPrefix}${link.href}" class="block px-4 py-2 text-sm ${activeClass}">${link.text}</a>`;
                });
            }
            html += `</div>`;
            return html;
        };

        const isShopPage = Object.values(allLinks["Technician Portal"]).flat().some(link => isActive(pathPrefix + link.href));
        const isSalesPage = Object.values(allLinks["Sales Portal"]).flat().some(link => isActive(pathPrefix + link.href));

        this.innerHTML = `
            <style>
                .slide-out-menu { transition: transform 0.3s ease-in-out; }
                .menu-overlay { transition: opacity 0.3s ease-in-out; }
                .dropdown-menu { display: none; }
                .dropdown-menu.show { display: block; }
                .nav-link { transition: all 0.2s ease; padding-bottom: 4px; border-bottom: 2px solid transparent; cursor: pointer; display: inline-flex; align-items: center; gap: 0.25rem; }
                .nav-link:hover { color: #FBBF24; border-bottom-color: #FBBF24; }
                .nav-link.active { color: #F59E0B; font-weight: 600; border-bottom-color: #F59E0B; }
                .accordion-content { transition: max-height 0.3s ease-in-out; }
            </style>
            <header class="no-print bg-gray-800 text-white sticky top-0 z-50 shadow-md">
                <div class="container mx-auto px-4 sm:px-6 py-3.5 flex justify-between items-center gap-3">
                    <a href="${pathPrefix}index.html" class="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight whitespace-nowrap">
                        <span class="text-amber-400">TDS</span> Training Portal
                    </a>

                    <div class="flex items-center gap-2 sm:gap-4">
                        <button type="button" id="tds-search-trigger" class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-700 hover:bg-gray-600 text-gray-200 text-sm transition-colors" aria-label="Search training portal">
                            <svg class="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                            <span class="hidden sm:inline">Search</span>
                            <kbd class="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-semibold bg-gray-800 text-gray-300 rounded border border-gray-600">Ctrl K</kbd>
                        </button>

                        <nav class="hidden md:flex items-center space-x-5">
                            <div class="relative has-dropdown">
                                <button type="button" class="nav-link bg-transparent border-0 text-white ${isShopPage ? 'active' : ''}">
                                    <span>Technician Portal</span>
                                    <svg class="w-4 h-4 opacity-75" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                                </button>
                                ${createDesktopDropdown("Technician Portal", "left-0")}
                            </div>
                            <div class="relative has-dropdown">
                                <button type="button" class="nav-link bg-transparent border-0 text-white ${isSalesPage ? 'active' : ''}">
                                    <span>Sales Portal</span>
                                    <svg class="w-4 h-4 opacity-75" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                                </button>
                                ${createDesktopDropdown("Sales Portal", "right-0")}
                            </div>
                            <a href="${pathPrefix}checklists/checklist_index.html" class="nav-link ${currentPath.includes('/checklists/') ? 'active' : ''}">Checklists</a>
                            <button type="button" id="tds-logout-desktop" class="${isAuthed() ? '' : 'hidden'} text-xs font-semibold px-3 py-1.5 rounded-md border border-gray-600 text-gray-300 hover:bg-red-600 hover:border-red-600 hover:text-white transition-colors">
                                Log Out
                            </button>
                        </nav>

                        <button type="button" id="mobile-menu-button" class="md:hidden p-1.5 rounded-md hover:bg-gray-700 focus:outline-none z-50" aria-label="Open navigation menu">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
                        </button>
                    </div>
                </div>
            </header>

            <!-- Mobile Slide-Out Drawer -->
            <div id="menu-overlay" class="no-print menu-overlay fixed inset-0 bg-black bg-opacity-50 z-40 hidden opacity-0"></div>
            <div id="slide-out-menu" class="no-print slide-out-menu fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-gray-900 shadow-xl z-50 transform -translate-x-full p-6 overflow-y-auto">
                <div class="flex justify-between items-center mb-6 pb-4 border-b border-gray-800">
                    <h2 class="text-xl font-bold text-white">Training Menu</h2>
                    <button type="button" id="close-menu-button" class="text-gray-400 hover:text-white p-1" aria-label="Close navigation menu">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>
                ${createSlideOutNav()}
                <div class="mt-6 pt-4 border-t border-gray-800">
                    <button type="button" id="tds-logout-mobile" class="${isAuthed() ? '' : 'hidden'} w-full py-2.5 px-4 rounded-md bg-gray-800 hover:bg-red-600 text-gray-200 hover:text-white font-semibold text-sm transition-colors">
                        Log Out of Portal
                    </button>
                </div>
            </div>

            <!-- Global Search Modal -->
            <div id="tds-search-modal" class="no-print fixed inset-0 z-[60] hidden items-start justify-center bg-black/60 backdrop-blur-xs pt-16 sm:pt-24 px-4">
                <div class="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border border-gray-200">
                    <div class="flex items-center border-b border-gray-200 px-4 py-3 gap-3">
                        <svg class="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                        <input type="text" id="tds-search-input" placeholder="Search SOPs, chemicals, scripts, objections, checklists..." class="w-full text-gray-900 placeholder-gray-400 text-base focus:outline-none">
                        <button type="button" id="tds-search-close" class="text-xs font-semibold text-gray-500 hover:text-gray-800 px-2 py-1 rounded border border-gray-200">ESC</button>
                    </div>
                    <div id="tds-search-results" class="max-h-[60vh] overflow-y-auto divide-y divide-gray-100 p-2">
                        <p class="text-sm text-gray-500 text-center py-8">Start typing to search all Technician, Sales, Playbook, and Checklist pages.</p>
                    </div>
                </div>
            </div>
        `;

        this.addEventListeners();
    }

    addEventListeners() {
        const menuButton = this.querySelector('#mobile-menu-button');
        const closeMenuButton = this.querySelector('#close-menu-button');
        const slideOutMenu = this.querySelector('#slide-out-menu');
        const menuOverlay = this.querySelector('#menu-overlay');

        const toggleMenu = () => {
            const isHidden = slideOutMenu.classList.contains('-translate-x-full');
            if (isHidden) {
                slideOutMenu.classList.remove('-translate-x-full');
                menuOverlay.classList.remove('hidden');
                setTimeout(() => menuOverlay.classList.remove('opacity-0'), 10);
            } else {
                slideOutMenu.classList.add('-translate-x-full');
                menuOverlay.classList.add('opacity-0');
                setTimeout(() => menuOverlay.classList.add('hidden'), 300);
            }
        };

        if (menuButton && slideOutMenu && menuOverlay && closeMenuButton) {
            menuButton.addEventListener('click', toggleMenu);
            closeMenuButton.addEventListener('click', toggleMenu);
            menuOverlay.addEventListener('click', toggleMenu);
        }

        // Mobile Accordion
        this.querySelectorAll('.accordion-toggle').forEach(button => {
            button.addEventListener('click', () => {
                const content = button.nextElementSibling;
                const icon = button.querySelector('svg');
                if (content.style.maxHeight && content.style.maxHeight !== '0px') {
                    content.style.maxHeight = '0px';
                    icon.classList.remove('rotate-180');
                } else {
                    content.style.maxHeight = content.scrollHeight + 'px';
                    icon.classList.add('rotate-180');
                }
            });
        });

        // Desktop/Tablet Dropdowns
        const dropdownTriggers = this.querySelectorAll('.has-dropdown > .nav-link');
        dropdownTriggers.forEach(trigger => {
            trigger.addEventListener('click', (event) => {
                event.stopPropagation();
                const menu = trigger.nextElementSibling;
                this.querySelectorAll('.dropdown-menu.show').forEach(openMenu => {
                    if (openMenu !== menu) openMenu.classList.remove('show');
                });
                menu.classList.toggle('show');
            });
        });

        window.addEventListener('click', () => {
            this.querySelectorAll('.dropdown-menu.show').forEach(openMenu => {
                openMenu.classList.remove('show');
            });
        });

        // Log Out Buttons
        const logoutDesktop = this.querySelector('#tds-logout-desktop');
        const logoutMobile = this.querySelector('#tds-logout-mobile');
        const handleLogout = () => {
            if (window.TDSAuth) window.TDSAuth.logout(false);
        };
        if (logoutDesktop) logoutDesktop.addEventListener('click', handleLogout);
        if (logoutMobile) logoutMobile.addEventListener('click', handleLogout);

        window.addEventListener('tds-auth-changed', () => {
            const authed = window.TDSAuth && window.TDSAuth.isAuthenticated();
            if (logoutDesktop) logoutDesktop.classList.toggle('hidden', !authed);
            if (logoutMobile) logoutMobile.classList.toggle('hidden', !authed);
        });

        // Global Search Modal
        const searchTrigger = this.querySelector('#tds-search-trigger');
        const searchModal = this.querySelector('#tds-search-modal');
        const searchInput = this.querySelector('#tds-search-input');
        const searchClose = this.querySelector('#tds-search-close');
        const searchResults = this.querySelector('#tds-search-results');

        const openSearch = () => {
            searchModal.classList.remove('hidden');
            searchModal.classList.add('flex');
            searchInput.focus();
            renderSearchResults(searchInput.value);
        };

        const closeSearch = () => {
            searchModal.classList.add('hidden');
            searchModal.classList.remove('flex');
        };

        const escapeHtml = (s) => String(s).replace(/[&<>"']/g, c => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[c]));

        const badgeColor = (portal) => {
            if (portal === 'Technician') return 'bg-blue-100 text-blue-800';
            if (portal === 'Sales') return 'bg-amber-100 text-amber-900';
            if (portal === 'Playbook') return 'bg-purple-100 text-purple-800';
            return 'bg-emerald-100 text-emerald-800';
        };

        const renderSearchResults = (query) => {
            const items = window.TDS_SEARCH_INDEX || [];
            const q = query.trim().toLowerCase();

            if (!q) {
                const featured = items.slice(0, 8);
                searchResults.innerHTML = featured.length
                    ? `<div class="px-3 py-1.5 text-xs font-semibold text-gray-400 uppercase">Quick Access</div>` +
                      featured.map(item => `
                        <a href="${item.url}" class="block px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                            <div class="flex items-center justify-between gap-2">
                                <span class="font-semibold text-gray-900 text-sm">${escapeHtml(item.title)}</span>
                                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full ${badgeColor(item.portal)}">${escapeHtml(item.portal)}</span>
                            </div>
                            <p class="text-xs text-gray-500 mt-0.5 line-clamp-1">${escapeHtml(item.summary)}</p>
                        </a>
                      `).join('')
                    : `<p class="text-sm text-gray-500 text-center py-8">Loading search index...</p>`;
                return;
            }

            const terms = q.split(/\s+/).filter(Boolean);
            const scored = items
                .map(item => {
                    const haystackTitle = item.title.toLowerCase();
                    const haystackHeadings = (item.headings || []).join(' ').toLowerCase();
                    const haystackBody = (item.text || '').toLowerCase();
                    let score = 0;

                    for (const t of terms) {
                        let matched = false;
                        if (haystackTitle.includes(t)) { score += 10; matched = true; }
                        if (haystackHeadings.includes(t)) { score += 5; matched = true; }
                        if (haystackBody.includes(t)) { score += 2; matched = true; }
                        if (!matched) return null;
                    }
                    return { item, score };
                })
                .filter(Boolean)
                .sort((a, b) => b.score - a.score)
                .slice(0, 15);

            if (scored.length === 0) {
                searchResults.innerHTML = `<p class="text-sm text-gray-500 text-center py-8">No results found for "<strong>${escapeHtml(query)}</strong>". Try another keyword like <em>IronX</em>, <em>NEPQ</em>, <em>deposit</em>, or <em>PPF</em>.</p>`;
                return;
            }

            searchResults.innerHTML = scored.map(({ item }) => {
                // Build a contextual snippet around the first matching term
                let snippet = item.summary;
                const lowerText = (item.text || '').toLowerCase();
                const idx = lowerText.indexOf(terms[0]);
                if (idx !== -1) {
                    const start = Math.max(0, idx - 55);
                    const end = Math.min(item.text.length, idx + 125);
                    snippet = (start > 0 ? '...' : '') + item.text.slice(start, end).trim() + (end < item.text.length ? '...' : '');
                }

                return `
                    <a href="${item.url}" class="block px-3 py-2.5 rounded-lg hover:bg-amber-50/60 transition-colors">
                        <div class="flex items-center justify-between gap-2">
                            <span class="font-semibold text-gray-900 text-sm">${escapeHtml(item.title)}</span>
                            <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full ${badgeColor(item.portal)}">${escapeHtml(item.portal)}</span>
                        </div>
                        <p class="text-xs text-gray-600 mt-0.5">${escapeHtml(snippet)}</p>
                    </a>
                `;
            }).join('');
        };

        if (searchTrigger) searchTrigger.addEventListener('click', openSearch);
        if (searchClose) searchClose.addEventListener('click', closeSearch);
        if (searchModal) {
            searchModal.addEventListener('click', (e) => {
                if (e.target === searchModal) closeSearch();
            });
        }
        if (searchInput) {
            searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
        }

        // Keyboard shortcuts: Ctrl+K / Cmd+K or '/' (when not typing in an input)
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                if (searchModal.classList.contains('hidden')) openSearch();
                else closeSearch();
            } else if (e.key === 'Escape' && !searchModal.classList.contains('hidden')) {
                closeSearch();
            } else if (
                e.key === '/' &&
                searchModal.classList.contains('hidden') &&
                !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)
            ) {
                e.preventDefault();
                openSearch();
            }
        });
    }
}

customElements.define('main-header', MainHeader);
