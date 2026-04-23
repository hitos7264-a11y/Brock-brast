/* =========================================================================
 * Block Blast Mobile Ultimate — Bot Selection Scene
 * -------------------------------------------------------------------------
 * 対戦ボットとボット難易度を選択する画面。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class BotSelectScene extends BB.BaseScene {
        constructor(el, app) {
            super('botselect', el);
            this.app = app;
            this.selected = null;
            this.difficulty = 'normal';
            this._build();
        }
        _build() {
            this.el.innerHTML = `
                <header class="bs-header">
                    <button class="btn-ghost" data-back>← 戻る</button>
                    <h2>対戦相手を選ぶ</h2>
                    <div></div>
                </header>
                <section class="bs-body" data-bs-body></section>
                <footer class="bs-footer">
                    <div class="bs-diff-row">
                        <label>難易度:</label>
                        ${['beginner', 'easy', 'normal', 'hard', 'expert', 'master'].map(d => `
                            <button class="bs-diff ${d === 'normal' ? 'active' : ''}" data-diff="${d}">${d.toUpperCase()}</button>
                        `).join('')}
                    </div>
                    <button class="bs-start" data-start disabled>対戦開始</button>
                </footer>
            `;
            this.body = this.el.querySelector('[data-bs-body]');
            this.el.querySelector('[data-back]').addEventListener('click', () => this._sm.back());
            this.el.querySelectorAll('[data-diff]').forEach(b => b.addEventListener('click', () => this._setDiff(b.getAttribute('data-diff'))));
            this.el.querySelector('[data-start]').addEventListener('click', () => this._start());
        }
        enter() { this._render(); }
        _setDiff(d) {
            this.difficulty = d;
            this.el.querySelectorAll('[data-diff]').forEach(b => b.classList.toggle('active', b.getAttribute('data-diff') === d));
        }
        _render() {
            const list = BB.BOT_PROFILES || [];
            this.body.innerHTML = list.map(p => `
                <button class="bot-profile-card ${this.selected === p.id ? 'selected' : ''}" data-bot="${p.id}" style="--p-color:${p.color}">
                    <div class="bot-avatar-big" style="background:${p.color}">${p.name[0]}</div>
                    <div class="bot-pf-name">${p.name}</div>
                    <div class="bot-pf-level">${p.level.toUpperCase()}</div>
                    <div class="bot-pf-quote">"${p.quote}"</div>
                </button>
            `).join('');
            this.body.querySelectorAll('[data-bot]').forEach(b => b.addEventListener('click', () => {
                this.selected = b.getAttribute('data-bot');
                const profile = list.find(p => p.id === this.selected);
                if (profile) this.difficulty = profile.level;
                this._setDiff(this.difficulty);
                this._render();
                this.el.querySelector('[data-start]').disabled = false;
            }));
        }
        _start() {
            if (!this.selected) return;
            this._sm.go('game', { mode: 'bot', botLevel: this.difficulty, botId: this.selected });
        }
    }
    BB.BotSelectScene = BotSelectScene;
})(window);
