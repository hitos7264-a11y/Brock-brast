/* =========================================================================
 * Block Blast Mobile Ultimate — Block Generator (Wrapper)
 * -------------------------------------------------------------------------
 * 旧命名の互換レイヤ。実装は PieceGenerator を利用する。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});
    BB.BlockGenerator = BB.PieceGenerator;
})(window);
