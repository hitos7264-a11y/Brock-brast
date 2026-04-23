/* =========================================================================
 * Modal Manager — 汎用モーダルダイアログの表示
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class ModalManager {
        constructor(rootId) {
            this.root = document.getElementById(rootId || 'modal-root');
            if (!this.root) {
                this.root = document.createElement('div');
                this.root.id = rootId || 'modal-root';
                this.root.className = 'modal-root';
                document.body.appendChild(this.root);
            }
            this.stack = [];
        }

        open(options) {
            options = options || {};
            const overlay = document.createElement('div');
            overlay.className = 'modal-overlay';
            const box = document.createElement('div');
            box.className = 'modal-box' + (options.className ? ' ' + options.className : '');

            if (options.title) {
                const h = document.createElement('h2');
                h.className = 'modal-title';
                h.textContent = options.title;
                box.appendChild(h);
            }
            if (options.html) {
                const body = document.createElement('div');
                body.className = 'modal-body';
                body.innerHTML = options.html;
                box.appendChild(body);
            } else if (options.message) {
                const body = document.createElement('div');
                body.className = 'modal-body';
                body.textContent = options.message;
                box.appendChild(body);
            }

            const footer = document.createElement('div');
            footer.className = 'modal-footer';
            (options.buttons || [{ label: 'OK', type: 'primary' }]).forEach((btn, idx) => {
                const b = document.createElement('button');
                b.className = 'modal-btn modal-btn-' + (btn.type || 'default');
                b.textContent = btn.label;
                b.addEventListener('click', () => {
                    try { btn.onClick && btn.onClick(); } catch (e) { console.error(e); }
                    if (btn.keepOpen) return;
                    this._close(overlay);
                });
                footer.appendChild(b);
            });
            box.appendChild(footer);
            overlay.appendChild(box);
            this.root.appendChild(overlay);
            this.stack.push(overlay);

            if (options.closeOnOverlay !== false) {
                overlay.addEventListener('click', (e) => {
                    if (e.target === overlay) this._close(overlay);
                });
            }

            return overlay;
        }

        _close(overlay) {
            const i = this.stack.indexOf(overlay);
            if (i >= 0) this.stack.splice(i, 1);
            overlay.classList.add('modal-closing');
            setTimeout(() => {
                if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
            }, 200);
        }

        closeTop() {
            const top = this.stack[this.stack.length - 1];
            if (top) this._close(top);
        }

        closeAll() {
            while (this.stack.length) this._close(this.stack[0]);
        }
    }

    BB.ModalManager = ModalManager;
})(window);
