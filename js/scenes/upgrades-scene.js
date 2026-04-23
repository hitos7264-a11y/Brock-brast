/* =========================================================================
 * Block Blast Mobile Ultimate — Upgrades Scene
 * -------------------------------------------------------------------------
 * ゲーム内のスコア倍率やアイテムドロップ率などを永続強化するツリー画面。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class UpgradesScene extends BB.BaseScene {
        constructor(el, app) {
            super('upgrades', el);
            this.app = app;
            this._build();
        }

        _build() {
            this.el.innerHTML = `
                <header class="up-header">
                    <button class="btn-ghost" data-back>← 戻る</button>
                    <h2>アップグレード</h2>
                    <div class="wallet-mini"><span>G</span><b data-wallet="gold">0</b></div>
                </header>
                <section class="up-body" data-up-body></section>
            `;
            this.body = this.el.querySelector('[data-up-body]');
            this.el.querySelector('[data-back]').addEventListener('click', () => this._sm.back());
        }

        enter() { this._render(); }

        _render() {
            const ups = BB.UPGRADES_DATA || [];
            const inv = this.app.inventory;
            this.el.querySelector('[data-wallet="gold"]').textContent = this.app.game.scoring.gold;
            this.body.innerHTML = ups.map(u => {
                const lv = (inv.upgrades && inv.upgrades[u.id]) || 0;
                const maxed = lv >= (u.maxLevel || 10);
                const cost = this._cost(u, lv);
                return `
                    <div class="up-card">
                        <div class="up-head">
                            <div class="up-name">${u.icon || ''} ${u.name}</div>
                            <div class="up-level">Lv.${lv}/${u.maxLevel || 10}</div>
                        </div>
                        <div class="up-desc">${u.description || ''}</div>
                        <div class="up-bar"><span style="width:${(lv / (u.maxLevel || 10)) * 100}%"></span></div>
                        <div class="up-foot">
                            <span class="up-effect">効果: +${(u.perLevel || 1) * lv}${u.unit || ''}</span>
                            <button class="up-buy" data-up="${u.id}" ${maxed ? 'disabled' : ''}>
                                ${maxed ? 'MAX' : 'Lv Up (' + cost + 'G)'}
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
            this.body.querySelectorAll('[data-up]').forEach(b => b.addEventListener('click', () => this._buy(b.getAttribute('data-up'))));
        }

        _cost(u, lv) {
            return Math.floor((u.baseCost || 100) * Math.pow(1.4, lv));
        }

        _buy(id) {
            const u = (BB.UPGRADES_DATA || []).find(x => x.id === id);
            if (!u) return;
            const inv = this.app.inventory;
            const lv = (inv.upgrades && inv.upgrades[id]) || 0;
            const cost = this._cost(u, lv);
            if (!this.app.game.scoring.spendGold(cost)) {
                this.app.ui.toast('ゴールドが足りません');
                return;
            }
            inv.upgrades[id] = lv + 1;
            this.app.ui.toast(u.name + ' が Lv.' + (lv + 1) + ' に！', { type: 'success' });
            this._render();
        }
    }

    BB.UpgradesScene = UpgradesScene;
})(window);
