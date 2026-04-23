/* Upgrade UI — アップグレード購入画面 */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class UpgradeUI {
        constructor(upgradeSystem, toast) {
            this.upg = upgradeSystem;
            this.toast = toast;
            this.listEl = document.getElementById('upgrades-list');
            this.render();
        }

        render() {
            if (!this.listEl || !this.upg) return;
            this.listEl.innerHTML = '';
            for (const u of this.upg.upgrades) {
                const lv = this.upg.getLevel(u.id);
                const maxLv = this.upg.getMaxLevel(u.id);
                const cost = this.upg.costFor(u.id);
                const el = document.createElement('div');
                el.className = 'upgrade-card';
                el.innerHTML = `
                  <div class="upgrade-icon">${u.icon || '⚙'}</div>
                  <div class="upgrade-name">${u.name}</div>
                  <div class="upgrade-desc">${u.description || ''}</div>
                  <div class="upgrade-level">Lv. ${lv} / ${maxLv}</div>
                  <div class="upgrade-cost">${cost.gold ? '🪙' + cost.gold : ''} ${cost.gems ? '💎' + cost.gems : ''}</div>
                  <button class="upgrade-buy-btn" data-id="${u.id}" ${lv >= maxLv ? 'disabled' : ''}>
                    ${lv >= maxLv ? 'MAX' : 'アップグレード'}
                  </button>
                `;
                this.listEl.appendChild(el);
            }
            this.listEl.querySelectorAll('.upgrade-buy-btn').forEach(b => {
                b.addEventListener('click', () => {
                    const id = b.dataset.id;
                    if (this.upg.buy(id)) {
                        this.toast && this.toast.success('アップグレードしました');
                        this.render();
                    } else {
                        this.toast && this.toast.error('購入できません');
                    }
                });
            });
        }
    }

    BB.UpgradeUI = UpgradeUI;
})(window);
