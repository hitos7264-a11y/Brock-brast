/* =========================================================================
 * Currency System — Gold / Gems / Tokens 通貨の合算管理
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class CurrencySystem {
        constructor(scoring) {
            this.scoring = scoring;
            this.tokens = 0;
            this.seasonPoints = 0;
        }

        get gold() { return this.scoring.gold; }
        get gems() { return this.scoring.gems; }

        addGold(n, r) { this.scoring.addGold(n, r); }
        addGems(n, r) { this.scoring.addGems(n, r); }
        spendGold(n) { return this.scoring.spendGold(n); }
        spendGems(n) { return this.scoring.spendGems(n); }

        addTokens(n) { this.tokens += n; }
        spendTokens(n) {
            if (this.tokens < n) return false;
            this.tokens -= n;
            return true;
        }

        convertGemsToGold(gems) {
            if (!this.spendGems(gems)) return false;
            this.addGold(gems * 100, 'convert');
            return true;
        }

        serialize() { return { tokens: this.tokens, seasonPoints: this.seasonPoints }; }
        deserialize(d) { if (!d) return; this.tokens = d.tokens || 0; this.seasonPoints = d.seasonPoints || 0; }
    }

    BB.CurrencySystem = CurrencySystem;
})(window);
