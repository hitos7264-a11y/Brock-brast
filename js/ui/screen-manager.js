/* =========================================================================
 * Screen Manager — セクション要素を画面単位で切り替える
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class ScreenManager {
        constructor() {
            this.current = null;
            this.history = [];
            this.listeners = [];
            this.screens = new Map();
            this._discover();
        }

        _discover() {
            const list = document.querySelectorAll('.screen');
            list.forEach(el => this.screens.set(el.id, el));
        }

        on(event, fn) { this.listeners.push({ event, fn }); }

        _emit(event, payload) {
            for (const l of this.listeners) if (l.event === event) try { l.fn(payload); } catch (e) { console.error(e); }
        }

        show(id, options) {
            options = options || {};
            if (this.current && this.current !== id) this.history.push(this.current);
            const cur = this.screens.get(this.current);
            const nxt = this.screens.get(id);
            if (cur) cur.classList.remove('active');
            if (nxt) {
                nxt.classList.add('active');
                this.current = id;
                this._emit('change', { from: cur ? cur.id : null, to: id });
            }
            return !!nxt;
        }

        back() {
            const prev = this.history.pop();
            if (prev) this.show(prev);
        }

        currentId() { return this.current; }
    }

    BB.ScreenManager = ScreenManager;
})(window);
