/* =========================================================================
 * Toast — 画面上部に通知を流す
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class ToastManager {
        constructor(containerId) {
            this.container = document.getElementById(containerId || 'toast-container');
            if (!this.container) {
                this.container = document.createElement('div');
                this.container.id = 'toast-container';
                this.container.className = 'toast-container';
                document.body.appendChild(this.container);
            }
        }

        show(msg, kind, duration) {
            kind = kind || 'info';
            duration = duration || 2600;
            const el = document.createElement('div');
            el.className = 'toast toast-' + kind;
            el.textContent = msg;
            this.container.appendChild(el);
            requestAnimationFrame(() => el.classList.add('toast-visible'));
            setTimeout(() => {
                el.classList.remove('toast-visible');
                el.classList.add('toast-closing');
                setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 240);
            }, duration);
            return el;
        }

        success(msg, d) { return this.show(msg, 'success', d); }
        warn(msg, d) { return this.show(msg, 'warn', d); }
        error(msg, d) { return this.show(msg, 'error', d); }
        info(msg, d) { return this.show(msg, 'info', d); }
    }

    BB.ToastManager = ToastManager;
})(window);
