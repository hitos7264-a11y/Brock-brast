/* Items UI — アイテム所持リストと使用ボタン */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class ItemsUI {
        constructor(itemSystem, toast) {
            this.itemSystem = itemSystem;
            this.toast = toast;
            this.listEl = document.getElementById('items-list');
            this.render();
        }

        render() {
            if (!this.listEl || !this.itemSystem) return;
            this.listEl.innerHTML = '';
            for (const it of this.itemSystem.all()) {
                const el = document.createElement('div');
                el.className = 'item-card';
                el.innerHTML = `
                  <div class="item-icon">${it.icon || '🎁'}</div>
                  <div class="item-name">${it.name}</div>
                  <div class="item-desc">${it.description || ''}</div>
                  <div class="item-count">所持: ${it.owned}</div>
                  <button class="item-buy-btn" data-id="${it.id}">購入</button>
                `;
                this.listEl.appendChild(el);
            }
            this.listEl.querySelectorAll('.item-buy-btn').forEach(b => {
                b.addEventListener('click', () => {
                    const id = b.dataset.id;
                    if (this.itemSystem.buy(id)) {
                        this.toast && this.toast.success('購入しました');
                        this.render();
                    } else {
                        this.toast && this.toast.error('通貨が不足しています');
                    }
                });
            });
        }
    }

    BB.ItemsUI = ItemsUI;
})(window);
