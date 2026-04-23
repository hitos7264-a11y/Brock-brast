/* =========================================================================
 * Achievement System — プレイヤーの実績管理
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class AchievementSystem {
        constructor(storage, scoring) {
            this.storage = storage;
            this.scoring = scoring;
            this.data = BB.ACHIEVEMENTS_DATA || [];
            this.progress = {};
            this.unlocked = {};
            this.listeners = [];
            this._load();
        }

        _load() {
            if (!this.storage) return;
            this.progress = this.storage.load('ach-progress', {});
            this.unlocked = this.storage.load('ach-unlocked', {});
        }

        _save() {
            if (!this.storage) return;
            this.storage.save('ach-progress', this.progress);
            this.storage.save('ach-unlocked', this.unlocked);
        }

        on(event, fn) { this.listeners.push({ event, fn }); }

        _emit(event, payload) {
            for (const l of this.listeners) if (l.event === event) { try { l.fn(payload); } catch (e) {} }
        }

        report(metric, amount) {
            // metric: 'score', 'lines', 'combo', 'placed', 'clears', 'playTime', ...
            for (const ach of this.data) {
                if (this.unlocked[ach.id]) continue;
                if (ach.metric !== metric) continue;
                const cur = this.progress[ach.id] || 0;
                const next = ach.cumulative ? cur + amount : Math.max(cur, amount);
                this.progress[ach.id] = next;
                if (next >= ach.target) {
                    this.unlocked[ach.id] = Date.now();
                    this._emit('unlocked', ach);
                    if (this.scoring && ach.reward) {
                        if (ach.reward.gold) this.scoring.addGold(ach.reward.gold, 'ach');
                        if (ach.reward.gems) this.scoring.addGems(ach.reward.gems, 'ach');
                    }
                }
            }
            this._save();
        }

        list() {
            return this.data.map(a => ({
                ...a,
                progress: this.progress[a.id] || 0,
                unlocked: !!this.unlocked[a.id],
                unlockedAt: this.unlocked[a.id] || 0,
            }));
        }
    }

    BB.AchievementSystem = AchievementSystem;
})(window);
