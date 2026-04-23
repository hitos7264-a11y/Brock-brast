/* =========================================================================
 * Block Blast Mobile Ultimate — Achievements Scene
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class AchievementsScene extends BB.BaseScene {
        constructor(el, app) {
            super('achievements', el);
            this.app = app;
            this._build();
        }
        _build() {
            this.el.innerHTML = `
                <header class="ach-header">
                    <button class="btn-ghost" data-back>← 戻る</button>
                    <h2>実績</h2>
                    <div></div>
                </header>
                <section class="ach-body" data-ach-body></section>
            `;
            this.body = this.el.querySelector('[data-ach-body]');
            this.el.querySelector('[data-back]').addEventListener('click', () => this._sm.back());
        }
        enter() { this._render(); }
        _render() {
            const list = BB.ACHIEVEMENTS_DATA || [];
            const prog = (this.app.inventory && this.app.inventory.achievements) || {};
            const unlocked = list.filter(a => prog[a.id]).length;
            this.body.innerHTML = `
                <div class="ach-summary">達成: <b>${unlocked}</b> / ${list.length}</div>
                ${list.map(a => {
                    const done = !!prog[a.id];
                    return `
                        <div class="ach-card ${done ? 'done' : ''}">
                            <div class="ach-icon">${a.icon || '🏆'}</div>
                            <div class="ach-info">
                                <div class="ach-name">${a.name}</div>
                                <div class="ach-desc">${a.description}</div>
                                <div class="ach-reward">報酬: ${a.reward || '—'}</div>
                            </div>
                            <div class="ach-status">${done ? '✅' : '🔒'}</div>
                        </div>
                    `;
                }).join('')}
            `;
        }
    }
    BB.AchievementsScene = AchievementsScene;
})(window);
