/* =========================================================================
 * Block Blast Mobile Ultimate — Collab Scene
 * -------------------------------------------------------------------------
 * 外部コラボレーション一覧。架空キャラ／IP とのコラボイベント情報を表示。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class CollabScene extends BB.BaseScene {
        constructor(el, app) {
            super('collab', el);
            this.app = app;
            this._build();
        }
        _build() {
            this.el.innerHTML = `
                <header class="collab-header">
                    <button class="btn-ghost" data-back>← 戻る</button>
                    <h2>コラボ・イベント</h2>
                    <div></div>
                </header>
                <section class="collab-body" data-collab-body></section>
            `;
            this.body = this.el.querySelector('[data-collab-body]');
            this.el.querySelector('[data-back]').addEventListener('click', () => this._sm.back());
        }
        enter() { this._render(); }
        _render() {
            const list = BB.COLLAB_DATA || [];
            this.body.innerHTML = list.map(c => `
                <div class="collab-card" style="--collab-tint:${c.color || '#6cbbf5'}">
                    <div class="collab-banner">
                        <div class="collab-title">${c.title}</div>
                        <div class="collab-tag">${c.tag || 'COLLAB'}</div>
                    </div>
                    <div class="collab-info">
                        <p>${c.description || ''}</p>
                        <div class="collab-meta">
                            <span>期間: ${c.period || '—'}</span>
                            <span>報酬: ${c.reward || '—'}</span>
                        </div>
                    </div>
                    <button class="collab-btn">参加する</button>
                </div>
            `).join('');
        }
    }
    BB.CollabScene = CollabScene;
})(window);
