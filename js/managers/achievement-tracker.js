/* =========================================================================
 * Block Blast Mobile Ultimate — Achievement Tracker
 * -------------------------------------------------------------------------
 * 実績を自動検知してインベントリに記録する。
 * GameManager からイベントを購読し、条件達成時にトーストを表示。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class AchievementTracker {
        constructor(app) {
            this.app = app;
            this.bind();
        }
        bind() {
            const g = this.app.game;
            g.on('placed', (p) => this._onPlaced(p));
            g.on('gameover', (p) => this._onGameOver(p));
            g.scoring.on('levelup', (p) => this._onLevelUp(p));
            g.scoring.on('combo', (p) => this._onCombo(p));
        }
        _onPlaced(payload) {
            const stats = this.app.inventory.stats;
            stats.totalPlaced++;
            if (payload.result) {
                stats.totalLines += (payload.result.clearedLines.length + payload.result.clearedColumns.length);
            }
            this._check('place-100', stats.totalPlaced >= 100);
            this._check('place-1000', stats.totalPlaced >= 1000);
            this._check('lines-100', stats.totalLines >= 100);
            this._check('lines-1000', stats.totalLines >= 1000);
            if (payload.result && (payload.result.clearedLines.length + payload.result.clearedColumns.length) >= 3) {
                this._check('triple-clear', true);
            }
            if (payload.result && payload.result.clearedSquares.length >= 1) {
                this._check('square-master', true);
            }
        }
        _onGameOver(p) {
            this.app.inventory.recordGame({
                score: p.score,
                combo: p.combo,
                placed: 0,
                lines: 0,
                win: (p.mode === 'bot' && p.score > (p.secondaryScore || 0)),
            });
            this._check('score-1k',   p.score >= 1000);
            this._check('score-10k',  p.score >= 10000);
            this._check('score-100k', p.score >= 100000);
            if (p.mode === 'bot' && p.score > (p.secondaryScore || 0)) {
                this._check('beat-bot', true);
            }
        }
        _onLevelUp(p) {
            this._check('level-5', p.level >= 5);
            this._check('level-20', p.level >= 20);
            this._check('level-50', p.level >= 50);
        }
        _onCombo(p) {
            this._check('combo-5',  p.combo >= 5);
            this._check('combo-10', p.combo >= 10);
            this._check('combo-20', p.combo >= 20);
        }
        _check(id, condition) {
            if (!condition) return;
            const done = this.app.inventory.completeAchievement(id);
            if (done) {
                const ach = (BB.ACHIEVEMENTS_DATA || []).find(a => a.id === id);
                const name = ach ? ach.name : id;
                this.app.ui && this.app.ui.toast('🏆 実績解除: ' + name, { type: 'success' });
            }
        }
    }
    BB.AchievementTracker = AchievementTracker;
})(window);
