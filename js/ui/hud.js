/* =========================================================================
 * Block Blast Mobile Ultimate — HUD (In-game Heads-Up Display)
 * -------------------------------------------------------------------------
 * スコア、コンボ、レベル、ゴールド、ジェム、ボットスコアなど、
 * ゲーム画面の上部／下部のメータ類を更新する軽量モジュール。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class HUD {
        constructor(rootEl, game) {
            this.root = rootEl;
            this.game = game;
            this.elements = {};
            this._find();
            this._bind();
            this.animatedScore = 0;
            this._tickInterval = null;
        }

        _find() {
            const root = this.root;
            this.elements.score       = root.querySelector('[data-hud="score"]');
            this.elements.best        = root.querySelector('[data-hud="best"]');
            this.elements.combo       = root.querySelector('[data-hud="combo"]');
            this.elements.level       = root.querySelector('[data-hud="level"]');
            this.elements.gold        = root.querySelector('[data-hud="gold"]');
            this.elements.gems        = root.querySelector('[data-hud="gems"]');
            this.elements.exp         = root.querySelector('[data-hud="exp"]');
            this.elements.expBar      = root.querySelector('[data-hud="exp-bar"]');
            this.elements.botName     = root.querySelector('[data-hud="bot-name"]');
            this.elements.botScore    = root.querySelector('[data-hud="bot-score"]');
            this.elements.time        = root.querySelector('[data-hud="time"]');
            this.elements.turn        = root.querySelector('[data-hud="turn"]');
        }

        _bind() {
            const g = this.game;
            g.scoring.on('score', () => this.update());
            g.scoring.on('gold',  () => this.update());
            g.scoring.on('gems',  () => this.update());
            g.scoring.on('exp',   () => this.update());
            g.scoring.on('levelup', (p) => this.pulse('level'));
            g.scoring.on('combo', () => this.update());
            g.on('placed', () => this.update());
            g.on('start', () => this.update());
        }

        update() {
            const s = this.game.scoring;
            if (this.elements.score) this.elements.score.textContent = this._fmt(s.score);
            if (this.elements.best)  this.elements.best.textContent  = this._fmt(s.bestScore);
            if (this.elements.combo) this.elements.combo.textContent = s.combo > 1 ? 'x' + s.combo : '-';
            if (this.elements.level) this.elements.level.textContent = 'Lv.' + s.level;
            if (this.elements.gold)  this.elements.gold.textContent  = this._fmt(s.gold);
            if (this.elements.gems)  this.elements.gems.textContent  = this._fmt(s.gems);
            const ex = s.expToNext();
            if (this.elements.exp)    this.elements.exp.textContent   = ex.have + ' / ' + ex.need;
            if (this.elements.expBar) this.elements.expBar.style.width = (ex.ratio * 100).toFixed(1) + '%';
            if (this.elements.botName && this.game.bot) this.elements.botName.textContent = this.game.bot.name + ' [' + this.game.bot.level + ']';
            if (this.elements.botScore) this.elements.botScore.textContent = this._fmt(this.game.secondaryScore || 0);
            if (this.elements.turn) this.elements.turn.textContent = 'Turn ' + this.game.turn;
            if (this.elements.time && this.game.mode === BB.GAME_MODES.TIME) {
                const rem = Math.max(0, this.game.timeLimit - this.game.timeElapsed);
                const mm = String(Math.floor(rem / 60)).padStart(2, '0');
                const ss = String(Math.floor(rem % 60)).padStart(2, '0');
                this.elements.time.textContent = mm + ':' + ss;
            }
        }

        pulse(key) {
            const el = this.elements[key];
            if (!el) return;
            el.classList.remove('pulse');
            void el.offsetWidth;
            el.classList.add('pulse');
        }

        _fmt(n) {
            if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
            if (n >= 1e3) return n.toLocaleString();
            return String(n);
        }
    }

    BB.HUD = HUD;
})(window);
