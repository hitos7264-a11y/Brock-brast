/* =========================================================================
 * Block Blast Mobile Ultimate — Items Scene
 * -------------------------------------------------------------------------
 * アイテム一覧と使用画面。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class ItemsScene extends BB.BaseScene {
        constructor(el, app) {
            super('items', el);
            this.app = app;
            this._build();
        }

        _build() {
            this.el.innerHTML = `
                <header class="items-header">
                    <button class="btn-ghost" data-back>← 戻る</button>
                    <h2>アイテム</h2>
                    <div></div>
                </header>
                <section class="items-body" data-items-body></section>
            `;
            this.body = this.el.querySelector('[data-items-body]');
            this.el.querySelector('[data-back]').addEventListener('click', () => this._sm.back());
        }

        enter() {
            this._render();
        }

        _render() {
            const items = BB.ITEMS_DATA || [];
            const inv = this.app.inventory || { items: {} };
            this.body.innerHTML = items.map(it => {
                const count = (inv.items && inv.items[it.id]) || 0;
                return `
                    <div class="item-card rarity-${it.rarity || 'common'}">
                        <div class="item-icon">${it.icon || '🧪'}</div>
                        <div class="item-info">
                            <div class="item-name">${it.name}</div>
                            <div class="item-desc">${it.description || ''}</div>
                            <div class="item-effect">効果: ${it.effectText || it.effect || ''}</div>
                        </div>
                        <div class="item-side">
                            <div class="item-count">x${count}</div>
                            <button class="item-use" data-use="${it.id}" ${count <= 0 ? 'disabled' : ''}>使用</button>
                        </div>
                    </div>
                `;
            }).join('');
            this.body.querySelectorAll('[data-use]').forEach(b => b.addEventListener('click', () => this._use(b.getAttribute('data-use'))));
        }

        _use(id) {
            const inv = this.app.inventory;
            if (!inv || !inv.items[id] || inv.items[id] <= 0) {
                this.app.ui.toast('アイテムがありません');
                return;
            }
            inv.items[id]--;
            this.app.game.useItem(id, {});
            this.app.ui.toast('アイテムを使用しました', { type: 'success' });
            this._render();
        }
    }

    BB.ItemsScene = ItemsScene;
})(window);
