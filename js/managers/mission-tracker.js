/* =========================================================================
 * Block Blast Mobile Ultimate — Mission Tracker
 * -------------------------------------------------------------------------
 * デイリー／ウィークリーミッションの進捗を追跡する。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class MissionTracker {
        constructor(app) {
            this.app = app;
            this.bind();
        }
        bind() {
            const g = this.app.game;
            g.on('placed', () => this._bump('daily-place', 1));
            g.on('gameover', (p) => {
                this._bump('daily-play', 1);
                if (p.score >= 5000) this._bump('daily-hi', 1);
                if (p.mode === 'bot' && p.score > (p.secondaryScore || 0)) this._bump('weekly-botwin', 1);
            });
        }
        _bump(id, amount) {
            const missions = BB.MISSIONS_DATA || [];
            const m = missions.find(x => x.id === id);
            if (!m) return;
            const cur = this.app.inventory.missions[id] || 0;
            const target = m.target || 100;
            const next = Math.min(100, Math.floor(((cur / 100) * target + amount) / target * 100));
            this.app.inventory.missions[id] = next;
            m.progress = next;
            this.app.inventory.persist();
        }
    }
    BB.MissionTracker = MissionTracker;
})(window);
