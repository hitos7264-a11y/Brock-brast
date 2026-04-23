/* =========================================================================
 * Level System — プレイヤー経験値とレベル、ステータス成長
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class LevelSystem {
        constructor(scoring) {
            this.scoring = scoring;
            this.levelStats = this._buildStats();
        }

        _buildStats() {
            const stats = {};
            for (let lvl = 1; lvl <= 200; lvl++) {
                stats[lvl] = {
                    scoreMultiplier: 1 + (lvl - 1) * 0.01,
                    goldMultiplier: 1 + (lvl - 1) * 0.008,
                    startingItems: Math.min(10, Math.floor(lvl / 5)),
                    handSizeBonus: lvl >= 30 ? 1 : 0,
                };
            }
            return stats;
        }

        getStats(level) {
            level = level || (this.scoring ? this.scoring.level : 1);
            return this.levelStats[level] || this.levelStats[1];
        }

        getProgress() {
            if (!this.scoring) return { ratio: 0, have: 0, need: 100 };
            return this.scoring.expToNext();
        }

        milestoneReward(level) {
            const rewards = [];
            if (level % 5 === 0) rewards.push({ type: 'gems', amount: 3 });
            if (level % 10 === 0) rewards.push({ type: 'gems', amount: 10 });
            if (level === 50) rewards.push({ type: 'skin', id: 'gold-skin' });
            if (level === 100) rewards.push({ type: 'skin', id: 'diamond-skin' });
            rewards.push({ type: 'gold', amount: 50 + level * 5 });
            return rewards;
        }
    }

    BB.LevelSystem = LevelSystem;
})(window);
