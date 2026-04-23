/* =========================================================================
 * Block Blast Mobile Ultimate — Missions Scene
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class MissionsScene extends BB.BaseScene {
        constructor(el, app) {
            super('missions', el);
            this.app = app;
            this._build();
        }
        _build() {
            this.el.innerHTML = `
                <header class="mi-header">
                    <button class="btn-ghost" data-back>← 戻る</button>
                    <h2>ミッション</h2>
                    <div></div>
                </header>
                <section class="mi-body" data-mi-body></section>
            `;
            this.body = this.el.querySelector('[data-mi-body]');
            this.el.querySelector('[data-back]').addEventListener('click', () => this._sm.back());
        }
        enter() { this._render(); }
        _render() {
            const list = BB.MISSIONS_DATA || [];
            this.body.innerHTML = list.map(m => `
                <div class="mi-card">
                    <div class="mi-icon">${m.icon || '📋'}</div>
                    <div class="mi-info">
                        <div class="mi-title">${m.title}</div>
                        <div class="mi-desc">${m.description || ''}</div>
                        <div class="mi-progress-bar"><span style="width:${Math.min(100, (m.progress || 0))}%"></span></div>
                        <div class="mi-reward">報酬: ${m.reward || ''}</div>
                    </div>
                    <button class="mi-claim" ${((m.progress || 0) < 100) ? 'disabled' : ''}>受け取る</button>
                </div>
            `).join('');
        }
    }
    BB.MissionsScene = MissionsScene;
})(window);
