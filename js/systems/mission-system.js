/* =========================================================================
 * Mission System — デイリー／ウィークリーのミッション
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class MissionSystem {
        constructor(storage, scoring) {
            this.storage = storage;
            this.scoring = scoring;
            this.data = BB.MISSIONS_DATA || [];
            this.dailyActive = [];
            this.progress = {};
            this.completed = {};
            this.lastRoll = 0;
            this._load();
            this._checkRoll();
        }

        _load() {
            if (!this.storage) return;
            const s = this.storage.load('missions', null);
            if (s) {
                this.dailyActive = s.dailyActive || [];
                this.progress = s.progress || {};
                this.completed = s.completed || {};
                this.lastRoll = s.lastRoll || 0;
            }
        }

        _save() {
            if (!this.storage) return;
            this.storage.save('missions', {
                dailyActive: this.dailyActive, progress: this.progress,
                completed: this.completed, lastRoll: this.lastRoll,
            });
        }

        _checkRoll() {
            const now = Date.now();
            const DAY = 24 * 3600 * 1000;
            if (now - this.lastRoll > DAY) {
                // 毎日の自動ロール
                const pool = this.data.filter(m => m.type === 'daily');
                const picks = [];
                for (let i = 0; i < Math.min(4, pool.length); i++) {
                    const idx = Math.floor(Math.random() * pool.length);
                    picks.push(pool[idx].id);
                    pool.splice(idx, 1);
                }
                this.dailyActive = picks;
                this.progress = {};
                this.completed = {};
                this.lastRoll = now;
                this._save();
            }
        }

        report(metric, amount) {
            for (const mid of this.dailyActive) {
                if (this.completed[mid]) continue;
                const m = this.data.find(x => x.id === mid);
                if (!m || m.metric !== metric) continue;
                this.progress[mid] = (this.progress[mid] || 0) + amount;
                if (this.progress[mid] >= m.target) {
                    this.completed[mid] = Date.now();
                    if (this.scoring && m.reward) {
                        if (m.reward.gold) this.scoring.addGold(m.reward.gold, 'mission');
                        if (m.reward.gems) this.scoring.addGems(m.reward.gems, 'mission');
                    }
                }
            }
            this._save();
        }

        listActive() {
            return this.dailyActive.map(id => {
                const m = this.data.find(x => x.id === id);
                return m ? {
                    ...m,
                    progress: this.progress[id] || 0,
                    completed: !!this.completed[id],
                } : null;
            }).filter(Boolean);
        }
    }

    BB.MissionSystem = MissionSystem;
})(window);
