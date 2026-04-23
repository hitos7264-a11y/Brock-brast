/* =========================================================================
 * Collab System — 外部IPコラボレーションイベントの管理
 * -------------------------------------------------------------------------
 * コラボデータ (BB.COLLAB_DATA) に基づき、期間限定キャラクター・スキン・
 * ストーリーを提供する。実際のライセンス契約下で運用する際は、該当 IP の
 * 使用許諾条項（ガイドライン、クレジット表記、表示期間等）を遵守する必要がある。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class CollabSystem {
        constructor(storage, itemSystem) {
            this.storage = storage;
            this.itemSystem = itemSystem;
            this.data = BB.COLLAB_DATA || [];
            this.claimed = {};
            this._load();
        }

        _load() {
            if (!this.storage) return;
            this.claimed = this.storage.load('collab-claimed', {});
        }

        _save() {
            if (!this.storage) return;
            this.storage.save('collab-claimed', this.claimed);
        }

        active(now) {
            now = now || Date.now();
            return this.data.filter(c => !c.start || c.start <= now).filter(c => !c.end || c.end >= now);
        }

        claimReward(collabId, rewardId) {
            const c = this.data.find(x => x.id === collabId);
            if (!c) return false;
            const r = (c.rewards || []).find(x => x.id === rewardId);
            if (!r) return false;
            const key = collabId + ':' + rewardId;
            if (this.claimed[key]) return false;
            this.claimed[key] = Date.now();
            if (r.type === 'item' && this.itemSystem) this.itemSystem.add(r.id, r.amount || 1);
            this._save();
            return true;
        }
    }

    BB.CollabSystem = CollabSystem;
})(window);
