/* =========================================================================
 * Upgrade System — 恒久的なアップグレード管理
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class UpgradeSystem {
        constructor(scoring, storage) {
            this.scoring = scoring;
            this.storage = storage;
            this.upgrades = BB.UPGRADES_DATA || [];
            this.levels = {};
            this._load();
        }

        _load() {
            const saved = this.storage ? this.storage.load('upgrades', {}) : {};
            for (const u of this.upgrades) {
                this.levels[u.id] = saved[u.id] || 0;
            }
        }

        _save() {
            if (this.storage) this.storage.save('upgrades', this.levels);
        }

        getLevel(id) { return this.levels[id] || 0; }

        getMaxLevel(id) {
            const u = this.upgrades.find(x => x.id === id);
            return u ? (u.maxLevel || 5) : 0;
        }

        costFor(id) {
            const u = this.upgrades.find(x => x.id === id);
            if (!u) return { gold: 0, gems: 0 };
            const lv = this.getLevel(id);
            const base = u.baseCost || { gold: 100 };
            const factor = Math.pow(u.costFactor || 1.6, lv);
            return {
                gold: Math.round((base.gold || 0) * factor),
                gems: Math.round((base.gems || 0) * factor),
            };
        }

        canBuy(id) {
            const u = this.upgrades.find(x => x.id === id);
            if (!u) return false;
            if (this.getLevel(id) >= this.getMaxLevel(id)) return false;
            const c = this.costFor(id);
            return this.scoring.gold >= c.gold && this.scoring.gems >= c.gems;
        }

        buy(id) {
            if (!this.canBuy(id)) return false;
            const c = this.costFor(id);
            this.scoring.spendGold(c.gold);
            if (c.gems) this.scoring.spendGems(c.gems);
            this.levels[id] = (this.levels[id] || 0) + 1;
            this._save();
            return true;
        }

        totalBonuses() {
            const total = {
                scoreMul: 0, goldMul: 0, gemsMul: 0, startingItems: 0,
                handSlotBonus: 0, comboBonus: 0, hintCount: 0,
            };
            for (const u of this.upgrades) {
                const lv = this.getLevel(u.id);
                if (!lv) continue;
                const per = u.perLevel || {};
                for (const k in per) total[k] = (total[k] || 0) + per[k] * lv;
            }
            return total;
        }

        reset() {
            for (const u of this.upgrades) this.levels[u.id] = 0;
            this._save();
        }
    }

    BB.UpgradeSystem = UpgradeSystem;
})(window);
