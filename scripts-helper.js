/**
 * TDS Training Portal - Sales Scripts Copy-to-Clipboard Helper
 *
 * Automatically adds a one-click "Copy Script" button to script/template blocks
 * on sales_scripts.html and sales/scripts/*.html playbooks.
 */
(function () {
    document.addEventListener('DOMContentLoaded', () => {
        const blocks = document.querySelectorAll('.script-section, .question-box');
        if (blocks.length === 0) return;

        blocks.forEach(block => {
            // Avoid double-injecting
            if (block.querySelector('.tds-copy-btn')) return;

            const heading = block.querySelector('h3, h4, p.font-semibold');
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'tds-copy-btn';
            btn.innerHTML = `
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                </svg>
                <span>Copy</span>
            `;

            btn.addEventListener('click', async () => {
                // Collect clean script text (prefer italicized quotes or list items, excluding the button itself)
                const clone = block.cloneNode(true);
                clone.querySelectorAll('.tds-copy-btn').forEach(el => el.remove());
                const ems = clone.querySelectorAll('em');
                let textToCopy = '';

                if (ems.length === 1 && !clone.querySelector('ul, ol')) {
                    textToCopy = ems[0].innerText.trim().replace(/^["']|["']$/g, '');
                } else {
                    if (heading) {
                        const hClone = clone.querySelector('h3, h4, p.font-semibold');
                        if (hClone) hClone.remove();
                    }
                    textToCopy = clone.innerText.trim().replace(/\n{3,}/g, '\n\n');
                }

                try {
                    if (navigator.clipboard && navigator.clipboard.writeText) {
                        await navigator.clipboard.writeText(textToCopy);
                    } else {
                        const ta = document.createElement('textarea');
                        ta.value = textToCopy;
                        ta.style.position = 'fixed';
                        ta.style.opacity = '0';
                        document.body.appendChild(ta);
                        ta.select();
                        document.execCommand('copy');
                        ta.remove();
                    }

                    btn.classList.add('copied');
                    btn.querySelector('span').textContent = 'Copied!';
                    setTimeout(() => {
                        btn.classList.remove('copied');
                        btn.querySelector('span').textContent = 'Copy';
                    }, 1800);
                } catch (_) {
                    btn.querySelector('span').textContent = 'Failed';
                }
            });

            if (heading && heading.parentElement === block) {
                const headerRow = document.createElement('div');
                headerRow.className = 'flex items-center justify-between gap-2 mb-1';
                block.insertBefore(headerRow, heading);
                headerRow.appendChild(heading);
                headerRow.appendChild(btn);
            } else {
                const topRow = document.createElement('div');
                topRow.className = 'flex justify-end mb-2';
                topRow.appendChild(btn);
                block.insertBefore(topRow, block.firstChild);
            }
        });
    });
})();
