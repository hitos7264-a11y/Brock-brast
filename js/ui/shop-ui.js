/* =========================================================================
 * Shop UI — ショップと擬似課金フロー
 * -------------------------------------------------------------------------
 * 実課金は行わない。購入前に利用規約の承認ダイアログが出る。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class ShopUI {
        constructor(shopSystem, modal, toast) {
            this.shop = shopSystem;
            this.modal = modal;
            this.toast = toast;
            this.listEl = document.getElementById('shop-list');
            this.categoryEls = document.querySelectorAll('[data-shop-category]');
            this.current = 'gems';
            this._bind();
            this.render();
        }

        _bind() {
            this.categoryEls.forEach(el => {
                el.addEventListener('click', () => {
                    this.current = el.dataset.shopCategory;
                    this.categoryEls.forEach(c => c.classList.toggle('active', c === el));
                    this.render();
                });
            });
        }

        render() {
            if (!this.listEl || !this.shop) return;
            this.listEl.innerHTML = '';
            const products = this.shop.listByCategory(this.current);
            for (const p of products) {
                const el = document.createElement('div');
                el.className = 'shop-card' + (p.hot ? ' hot' : '') + (p.best ? ' best' : '');
                el.innerHTML = `
                  ${p.badge ? `<div class="shop-badge">${p.badge}</div>` : ''}
                  <div class="shop-img">${p.icon || '💎'}</div>
                  <div class="shop-name">${p.name}</div>
                  <div class="shop-desc">${p.description || ''}</div>
                  <div class="shop-price">${this._priceLabel(p)}</div>
                  <button class="shop-buy-btn" data-id="${p.id}">購入</button>
                `;
                this.listEl.appendChild(el);
            }
            this.listEl.querySelectorAll('.shop-buy-btn').forEach(b => {
                b.addEventListener('click', () => this._confirmPurchase(b.dataset.id));
            });
        }

        _priceLabel(p) {
            if (p.priceUsd) return `¥${p.priceJpy || Math.round(p.priceUsd * 150)}`;
            if (p.priceGems) return `💎 ${p.priceGems}`;
            if (p.priceGold) return `🪙 ${p.priceGold}`;
            return '—';
        }

        _confirmPurchase(productId) {
            const p = this.shop.products.find(x => x.id === productId);
            if (!p) return;
            const needsTerms = !!p.realMoney;
            const body = `
              <p><strong>${p.name}</strong></p>
              <p>${p.description || ''}</p>
              <p>価格: ${this._priceLabel(p)}</p>
              ${needsTerms ? '<p class="shop-terms-note">課金には利用規約およびプライバシーポリシーへの同意と年齢確認が必要です。</p>' : ''}
              ${needsTerms ? '<label><input type="checkbox" id="shop-terms-check"> 利用規約に同意します</label><br>' : ''}
              ${needsTerms ? '<label><input type="checkbox" id="shop-age-check"> 18歳以上または保護者の同意があります</label>' : ''}
            `;
            this.modal.open({
                title: '購入確認',
                html: body,
                buttons: [
                    { label: 'キャンセル', type: 'secondary' },
                    {
                        label: '購入する', type: 'primary', keepOpen: true, onClick: () => {
                            let termsAccepted = true, ageVerified = true;
                            if (needsTerms) {
                                termsAccepted = document.getElementById('shop-terms-check')?.checked;
                                ageVerified = document.getElementById('shop-age-check')?.checked;
                            }
                            const res = this.shop.purchase(productId, { termsAccepted, ageVerified });
                            if (res.success) {
                                this.modal.closeTop();
                                this.toast && this.toast.success('購入完了しました！');
                                this.render();
                            } else {
                                this.toast && this.toast.error({
                                    terms: '利用規約に同意してください', age: '年齢確認が必要です',
                                    nogold: 'ゴールド不足', nogems: 'ジェム不足', notfound: '商品がありません',
                                }[res.reason] || '購入に失敗しました');
                            }
                        }
                    },
                ]
            });
        }
    }

    BB.ShopUI = ShopUI;
})(window);
