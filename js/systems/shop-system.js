/* =========================================================================
 * Shop System — ショップカテゴリ、課金、外部決済の擬似実装
 * -------------------------------------------------------------------------
 * NOTE: 本プロジェクトは静的サイトのため、実課金は行わない。
 *   「購入」は擬似フローで、利用規約を承諾後に実行される。
 *   実運用する場合は、サーバーサイドのレシート検証と StoreKit/Billing を
 *   組み合わせた連携が必要。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class ShopSystem {
        constructor(scoring, itemSystem, storage) {
            this.scoring = scoring;
            this.itemSystem = itemSystem;
            this.storage = storage;
            this.products = BB.SHOP_DATA || [];
            this.history = [];
            this.cart = [];
            this._load();
        }

        _load() {
            if (!this.storage) return;
            this.history = this.storage.load('shop-history', []);
        }

        _save() {
            if (!this.storage) return;
            this.storage.save('shop-history', this.history);
        }

        listByCategory(cat) {
            return this.products.filter(p => p.category === cat);
        }

        addToCart(productId) {
            this.cart.push(productId);
        }

        removeFromCart(productId) {
            const i = this.cart.indexOf(productId);
            if (i >= 0) this.cart.splice(i, 1);
        }

        clearCart() { this.cart = []; }

        /**
         * 擬似購入。利用規約承認が必要。
         * purchase(productId, { termsAccepted: true, ageVerified: true })
         */
        purchase(productId, options) {
            options = options || {};
            if (!options.termsAccepted) return { success: false, reason: 'terms' };
            const p = this.products.find(x => x.id === productId);
            if (!p) return { success: false, reason: 'notfound' };
            if (p.realMoney && !options.ageVerified) return { success: false, reason: 'age' };
            // ゲーム内通貨購入ならチェック
            if (p.priceGold && !this.scoring.spendGold(p.priceGold)) return { success: false, reason: 'nogold' };
            if (p.priceGems && !this.scoring.spendGems(p.priceGems)) return { success: false, reason: 'nogems' };
            // 付与
            if (p.rewards) {
                for (const r of p.rewards) {
                    if (r.type === 'gold') this.scoring.addGold(r.amount, 'shop');
                    else if (r.type === 'gems') this.scoring.addGems(r.amount, 'shop');
                    else if (r.type === 'item' && this.itemSystem) this.itemSystem.add(r.id, r.amount || 1);
                }
            }
            this.history.push({ productId, at: Date.now() });
            this._save();
            return { success: true, product: p };
        }
    }

    BB.ShopSystem = ShopSystem;
})(window);
