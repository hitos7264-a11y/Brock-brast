/* =========================================================================
 * Block Blast Mobile Ultimate — Notification Manager
 * -------------------------------------------------------------------------
 * 画面内イベント通知（Level Up, Combo, Achievement, Quest Clear 等）を
 * 視覚的に派手に表示する。HUD とは独立して発火できる。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class NotificationManager {
        constructor(root) {
            this.root = root || document.body;
            this.container = null;
            this._ensure();
            this.queue = [];
            this.running = false;
        }
        _ensure() {
            let c = document.getElementById('notify-container');
            if (!c) {
                c = document.createElement('div');
                c.id = 'notify-container';
                c.className = 'notify-container';
                this.root.appendChild(c);
            }
            this.container = c;
        }
        show(title, subtitle, type) {
            this.queue.push({ title, subtitle, type: type || 'info' });
            if (!this.running) this._run();
        }
        _run() {
            this.running = true;
            const next = this.queue.shift();
            if (!next) { this.running = false; return; }
            const el = document.createElement('div');
            el.className = 'notify-card notify-' + next.type;
            el.innerHTML = `
                <div class="notify-icon">${next.type === 'achievement' ? '🏆' : next.type === 'levelup' ? '⭐' : '✨'}</div>
                <div class="notify-text">
                    <div class="notify-title"></div>
                    <div class="notify-sub"></div>
                </div>
            `;
            el.querySelector('.notify-title').textContent = next.title;
            el.querySelector('.notify-sub').textContent = next.subtitle;
            this.container.appendChild(el);
            requestAnimationFrame(() => el.classList.add('show'));
            setTimeout(() => {
                el.classList.add('hide');
                setTimeout(() => { el.remove(); this._run(); }, 400);
            }, 2200);
        }
    }
    BB.NotificationManager = NotificationManager;
})(window);
