/* =========================================================================
 * Block Blast Mobile Ultimate — Scoring Module
 * -------------------------------------------------------------------------
 * スコア計算とハイスコア管理、レベル経験値、Gold / Gem などの通貨、
 * アイテムドロップ、連鎖ボーナス、スペシャルイベントなどを一括管理。
 * ========================================================================= */
(function (global) {
    'use strict';

    const BB = global.BB || (global.BB = {});

    const LEVEL_CURVE = [];
    for (let i = 0; i < 200; i++) {
        LEVEL_CURVE.push(Math.floor(100 * Math.pow(i + 1, 1.55) + 80 * (i + 1)));
    }

    class Scoring {
        constructor(state) {
            this.state = state;
            this.score = 0;
            this.bestScore = 0;
            this.combo = 0;
            this.maxCombo = 0;
            this.scoreMultiplier = 1.0;
            this.streakBonus = 1.0;
            this.exp = 0;
            this.level = 1;
            this.gold = 0;
            this.gems = 0;
            this.lastEventTime = 0;
            this.listeners = [];
        }

        on(event, fn) {
            this.listeners.push({ event, fn });
        }

        emit(event, payload) {
            for (const l of this.listeners) {
                if (l.event === event) {
                    try { l.fn(payload); } catch (e) { console.error(e); }
                }
            }
        }

        reset() {
            this.score = 0;
            this.combo = 0;
            this.maxCombo = 0;
            this.scoreMultiplier = 1.0;
            this.streakBonus = 1.0;
        }

        addScore(raw, reason) {
            const applied = Math.round(raw * this.scoreMultiplier * this.streakBonus);
            this.score += applied;
            if (this.score > this.bestScore) this.bestScore = this.score;
            this.emit('score', { amount: applied, total: this.score, reason });
            // XP は 1/5 スケール
            this.addExp(Math.max(1, Math.round(applied / 5)));
            return applied;
        }

        addGold(amount, reason) {
            this.gold += amount;
            this.emit('gold', { amount, total: this.gold, reason });
        }

        addGems(amount, reason) {
            this.gems += amount;
            this.emit('gems', { amount, total: this.gems, reason });
        }

        spendGold(amount) {
            if (this.gold < amount) return false;
            this.gold -= amount;
            this.emit('gold', { amount: -amount, total: this.gold, reason: 'spend' });
            return true;
        }

        spendGems(amount) {
            if (this.gems < amount) return false;
            this.gems -= amount;
            this.emit('gems', { amount: -amount, total: this.gems, reason: 'spend' });
            return true;
        }

        addExp(amount) {
            this.exp += amount;
            while (this.level < LEVEL_CURVE.length && this.exp >= LEVEL_CURVE[this.level - 1]) {
                this.exp -= LEVEL_CURVE[this.level - 1];
                this.level++;
                this.emit('levelup', { level: this.level });
                // レベルアップ報酬
                this.addGold(50 + this.level * 10, 'levelup');
                if (this.level % 5 === 0) this.addGems(1, 'levelup');
            }
            this.emit('exp', { amount, total: this.exp, level: this.level });
        }

        expToNext() {
            const need = LEVEL_CURVE[this.level - 1] || 999999;
            return { have: this.exp, need, ratio: this.exp / need };
        }

        registerCombo(info) {
            this.combo = info.comboCounter || 0;
            if (this.combo > this.maxCombo) this.maxCombo = this.combo;
            // ストリークボーナス: 5コンボ毎に 1.1倍、最大 2.5倍
            this.streakBonus = Math.min(2.5, 1.0 + Math.floor(this.combo / 5) * 0.1);
            this.emit('combo', { combo: this.combo });
        }

        applyPlacementScore(info) {
            const gained = this.addScore(info.scoreInfo.total, 'placement');
            // ゴールド: スコアの 1% 程度
            if (info.scoreInfo.total > 0) {
                const gold = Math.max(1, Math.floor(info.scoreInfo.total / 100));
                this.addGold(gold, 'placement');
            }
            // ラインクリアで追加ボーナス
            if (info.clearedLines.length + info.clearedColumns.length > 0) {
                this.addGold((info.clearedLines.length + info.clearedColumns.length) * 5, 'clear');
            }
            if (info.clearedSquares.length > 0) {
                this.addGems(info.clearedSquares.length, 'square-clear');
            }
            return gained;
        }

        setMultiplier(mul) {
            this.scoreMultiplier = mul;
        }

        gameOver() {
            this.emit('gameover', { score: this.score, best: this.bestScore, combo: this.maxCombo });
        }

        serialize() {
            return {
                bestScore: this.bestScore,
                level: this.level,
                exp: this.exp,
                gold: this.gold,
                gems: this.gems,
                maxCombo: this.maxCombo,
            };
        }

        deserialize(d) {
            if (!d) return;
            this.bestScore = d.bestScore || 0;
            this.level = d.level || 1;
            this.exp = d.exp || 0;
            this.gold = d.gold || 0;
            this.gems = d.gems || 0;
            this.maxCombo = d.maxCombo || 0;
        }
    }

    BB.Scoring = Scoring;
    BB.LEVEL_CURVE = LEVEL_CURVE;
})(window);
