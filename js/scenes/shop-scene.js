/* =========================================================================
 * Block Blast Mobile Ultimate — Shop Scene
 * -------------------------------------------------------------------------
 * ショップ（課金）画面。
 *   - ジェム購入
 *   - ゴールドパック
 *   - テーマ・スキン
 *   - バトルパス
 *   - 限定コラボ
 * 実際の決済はモックとして alert/toast で表現する。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class ShopScene extends BB.BaseScene {
        constructor(el, app) {
            super('shop', el);
            this.app = app;
            this.tab = 'gems';
            this._build();
        }

        _build() {
            this.el.innerHTML = `
                <header class="shop-header">
                    <button class="btn-ghost" data-back>← 戻る</button>
                    <h2>ショップ</h2>
                    <div class="shop-wallet">
                        <span class="chip gold"><i>G</i><b data-wallet="gold">0</b></span>
                        <span class="chip gem"><i>♦</i><b data-wallet="gems">0</b></span>
                    </div>
                </header>
                <nav class="shop-tabs">
                    <button class="shop-tab active" data-tab="gems">💎 ジェム</button>
                    <button class="shop-tab" data-tab="gold">🪙 ゴールド</button>
                    <button class="shop-tab" data-tab="bundles">📦 バンドル</button>
                    <button class="shop-tab" data-tab="themes">🎨 テーマ</button>
                    <button class="shop-tab" data-tab="pass">🏆 バトルパス</button>
                </nav>
                <section class="shop-body" data-shop-body></section>
                <footer class="shop-notice">
                    ※ 全ての購入には未成年の方の保護者の同意が必要です。デジタルアイテムの性質上、
                    いかなる返金・交換もできません。詳細は「利用規約」および「特定商取引法に基づく表記」を確認してください。
                </footer>
            `;
            this.body = this.el.querySelector('[data-shop-body]');
            this.el.querySelector('[data-back]').addEventListener('click', () => this._sm.back());
            this.el.querySelectorAll('[data-tab]').forEach(t => t.addEventListener('click', () => this._setTab(t.getAttribute('data-tab'))));
        }

        enter() {
            this._refreshWallet();
            this._setTab(this.tab);
        }

        _refreshWallet() {
            const s = this.app.game.scoring;
            this.el.querySelector('[data-wallet="gold"]').textContent = s.gold;
            this.el.querySelector('[data-wallet="gems"]').textContent = s.gems;
        }

        _setTab(t) {
            this.tab = t;
            this.el.querySelectorAll('.shop-tab').forEach(b => b.classList.toggle('active', b.getAttribute('data-tab') === t));
            this._render();
        }

        _render() {
            const data = BB.SHOP_DATA || {};
            const items = data[this.tab] || [];
            this.body.innerHTML = items.map(i => this._cardHTML(i)).join('');
            this.body.querySelectorAll('[data-buy]').forEach(b => b.addEventListener('click', () => this._purchase(b.getAttribute('data-buy'))));
        }

        _cardHTML(i) {
            return `
                <div class="shop-card rarity-${i.rarity || 'common'}">
                    <div class="shop-card-icon">${i.icon || '💎'}</div>
                    <div class="shop-card-title">${i.name}</div>
                    <div class="shop-card-desc">${i.description || ''}</div>
                    <div class="shop-card-tag">${i.tag || ''}</div>
                    <button class="shop-card-buy" data-buy="${i.id}">${i.priceText || '¥' + i.price}</button>
                </div>
            `;
        }

        _purchase(id) {
            const data = BB.SHOP_DATA || {};
            let item = null;
            for (const k of Object.keys(data)) {
                const f = (data[k] || []).find(x => x.id === id);
                if (f) { item = f; break; }
            }
            if (!item) return;
            // モック購入フロー
            this.app.ui.confirm('購入確認', item.name + ' を ' + (item.priceText || '¥' + item.price) + ' で購入しますか?', () => {
                this._grant(item);
                this.app.ui.toast('購入が完了しました！', { type: 'success' });
                this._refreshWallet();
            });
        }

        _grant(item) {
            const s = this.app.game.scoring;
            if (item.gems)  s.addGems(item.gems,  'purchase');
            if (item.gold)  s.addGold(item.gold,  'purchase');
            if (item.exp)   s.addExp(item.exp);
            if (item.theme) this.app.inventory.unlockTheme(item.theme);
            if (item.items) (item.items || []).forEach(it => this.app.inventory.addItem(it.id, it.count || 1));
        }
    }

    BB.ShopScene = ShopScene;
})(window);
