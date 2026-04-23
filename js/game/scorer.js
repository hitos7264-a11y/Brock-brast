/* =========================================================================
 * Scorer (alias) — Scoring クラスを BB.Scorer として再エクスポート
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});
    BB.Scorer = BB.Scoring;
})(window);
