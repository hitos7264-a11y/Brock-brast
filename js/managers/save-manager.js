/* =========================================================================
 * Block Blast Mobile Ultimate — Save Manager
 * -------------------------------------------------------------------------
 * ゲーム進行 (GameManager のスナップショット) を LocalStorage に保存し、
 * 起動時に復元する。Inventory とは別領域に保存される。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});
    const STORAGE_KEY = 'bb_game_v1';

    class SaveManager {
        constructor(app) {
            this.app = app;
            this.auto = true;
            this._bind();
        }
        _bind() {
            const g = this.app.game;
            g.on('placed', () => this.save());
            g.on('gameover', () => this.save());
            g.on('start', () => this.save());
        }
        save() {
            if (!this.auto) return;
            try {
                const snap = this.app.game.serialize();
                localStorage.setItem(STORAGE_KEY, JSON.stringify(snap));
            } catch (e) {}
        }
        load() {
            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                if (!raw) return null;
                return JSON.parse(raw);
            } catch (e) {
                return null;
            }
        }
        clear() {
            try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
        }
    }
    BB.SaveManager = SaveManager;
})(window);
