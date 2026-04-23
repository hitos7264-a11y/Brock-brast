/* =========================================================================
 * Block Blast Mobile Ultimate — UI Manager
 * -------------------------------------------------------------------------
 * 通知・モーダル・HUD・トースト・ダイアログなどを一括管理する。
 * 各シーンは UIManager を通して共通コンポーネントを利用する。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class UIManager {
        constructor(root) {
            this.root = root || document.body;
            this.toasts = [];
            this.toastContainer = null;
            this.modalContainer = null;
            this._ensureContainers();
            this.vibrateEnabled = true;
        }

        _ensureContainers() {
            if (!this.toastContainer) {
                this.toastContainer = document.getElementById('toast-container');
                if (!this.toastContainer) {
                    const d = document.createElement('div');
                    d.id = 'toast-container';
                    d.className = 'toast-container';
                    this.root.appendChild(d);
                    this.toastContainer = d;
                }
            }
            if (!this.modalContainer) {
                this.modalContainer = document.getElementById('modal-container');
                if (!this.modalContainer) {
                    const d = document.createElement('div');
                    d.id = 'modal-container';
                    d.className = 'modal-container';
                    this.root.appendChild(d);
                    this.modalContainer = d;
                }
            }
        }

        toast(message, options) {
            options = options || {};
            const duration = options.duration || 2200;
            const type = options.type || 'info';
            const el = document.createElement('div');
            el.className = 'toast toast-' + type;
            el.innerHTML = '<span class="toast-icon"></span><span class="toast-msg"></span>';
            el.querySelector('.toast-msg').textContent = message;
            this.toastContainer.appendChild(el);
            requestAnimationFrame(() => el.classList.add('toast-enter'));
            setTimeout(() => {
                el.classList.add('toast-leave');
                setTimeout(() => el.remove(), 400);
            }, duration);
        }

        vibrate(ms) {
            if (!this.vibrateEnabled) return;
            if (navigator && typeof navigator.vibrate === 'function') {
                try { navigator.vibrate(ms || 25); } catch (e) {}
            }
        }

        showModal(content, options) {
            options = options || {};
            const overlay = document.createElement('div');
            overlay.className = 'modal-overlay';
            const box = document.createElement('div');
            box.className = 'modal-box' + (options.className ? ' ' + options.className : '');
            if (typeof content === 'string') box.innerHTML = content;
            else box.appendChild(content);
            if (options.buttons && options.buttons.length) {
                const bar = document.createElement('div');
                bar.className = 'modal-buttons';
                options.buttons.forEach(b => {
                    const btn = document.createElement('button');
                    btn.className = 'btn ' + (b.className || '');
                    btn.textContent = b.label;
                    btn.addEventListener('click', () => {
                        if (b.onClick) b.onClick();
                        if (b.closeOnClick !== false) this.closeModal(overlay);
                    });
                    bar.appendChild(btn);
                });
                box.appendChild(bar);
            }
            overlay.appendChild(box);
            this.modalContainer.appendChild(overlay);
            requestAnimationFrame(() => overlay.classList.add('modal-show'));
            if (options.dismissible !== false) {
                overlay.addEventListener('click', (e) => {
                    if (e.target === overlay) this.closeModal(overlay);
                });
            }
            return overlay;
        }

        closeModal(overlay) {
            overlay.classList.remove('modal-show');
            overlay.classList.add('modal-hide');
            setTimeout(() => overlay.remove(), 300);
        }

        confirm(title, message, onYes, onNo) {
            const c = document.createElement('div');
            c.innerHTML = '<h3 class="modal-title"></h3><p class="modal-text"></p>';
            c.querySelector('.modal-title').textContent = title;
            c.querySelector('.modal-text').textContent = message;
            return this.showModal(c, {
                buttons: [
                    { label: 'キャンセル', className: 'btn-ghost', onClick: onNo },
                    { label: '決定', className: 'btn-primary', onClick: onYes },
                ],
            });
        }

        showLoading(message) {
            const c = document.createElement('div');
            c.className = 'loading-inner';
            c.innerHTML = '<div class="loading-spinner"></div><p class="loading-text"></p>';
            c.querySelector('.loading-text').textContent = message || 'Loading...';
            return this.showModal(c, { dismissible: false, className: 'modal-loading' });
        }
    }

    BB.UIManager = UIManager;
})(window);
