/* =========================================================================
 * Item System — 使用可能アイテムの所持数と使用ロジック
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class ItemSystem {
        constructor(game, storage, scoring) {
            this.game = game;
            this.storage = storage;
            this.scoring = scoring;
            this.counts = {};
            this.items = BB.ITEMS_DATA || [];
            this._load();
        }

        _load() {
            const saved = this.storage ? this.storage.load('items', {}) : {};
            for (const it of this.items) this.counts[it.id] = saved[it.id] || 0;
        }

        _save() { if (this.storage) this.storage.save('items', this.counts); }

        own(id) { return this.counts[id] || 0; }

        add(id, n) {
            if (n == null) n = 1;
            this.counts[id] = (this.counts[id] || 0) + n;
            this._save();
        }

        use(id, target) {
            if ((this.counts[id] || 0) <= 0) return false;
            this.counts[id]--;
            this._save();
            if (this.game) this.game.useItem(id, target);
            return true;
        }

        all() {
            return this.items.map(it => ({ ...it, owned: this.counts[it.id] || 0 }));
        }

        buy(id) {
            const it = this.items.find(x => x.id === id);
            if (!it) return false;
            const cost = it.price || {};
            if (cost.gold && this.scoring.gold < cost.gold) return false;
            if (cost.gems && this.scoring.gems < cost.gems) return false;
            if (cost.gold) this.scoring.spendGold(cost.gold);
            if (cost.gems) this.scoring.spendGems(cost.gems);
            this.add(id, 1);
            return true;
        }
    }

    BB.ItemSystem = ItemSystem;
})(window);
