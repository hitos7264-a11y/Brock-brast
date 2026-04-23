/* =========================================================================
 * Combo Manager — コンボ演出やチェイン・テキストのトリガー管理
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class ComboManager {
        constructor() {
            this.combo = 0;
            this.lastComboAt = 0;
            this.pendingPops = [];
            this.COMBO_TIMEOUT = 5000;
        }

        notifyClear(info) {
            const now = Date.now();
            if (info.comboCounter > 0) {
                this.combo = info.comboCounter;
                this.lastComboAt = now;
                this.pendingPops.push({
                    type: 'combo',
                    value: this.combo,
                    x: 0, y: 0,
                    createdAt: now,
                    text: this._textFor(this.combo),
                });
            }
        }

        _textFor(c) {
            if (c >= 10) return 'LEGENDARY!';
            if (c >= 7) return 'INCREDIBLE!';
            if (c >= 5) return 'SUPER!';
            if (c >= 3) return 'GREAT!';
            if (c >= 2) return 'COMBO!';
            return 'NICE!';
        }

        tick(now) {
            if (this.combo > 0 && now - this.lastComboAt > this.COMBO_TIMEOUT) {
                this.combo = 0;
            }
        }

        consumePop() {
            return this.pendingPops.shift();
        }
    }

    BB.ComboManager = ComboManager;
})(window);
