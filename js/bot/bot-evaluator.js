/* =========================================================================
 * Bot Evaluator — 盤面評価関数のコレクション
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    const Evaluator = {
        // 盤面の「密度ムラ」を評価 (低いほうが良い)
        unevenness(board) {
            const rows = [];
            const cols = [];
            for (let y = 0; y < board.size; y++) {
                let r = 0;
                for (let x = 0; x < board.size; x++) if (board.grid[y][x] !== 0) r++;
                rows.push(r);
            }
            for (let x = 0; x < board.size; x++) {
                let c = 0;
                for (let y = 0; y < board.size; y++) if (board.grid[y][x] !== 0) c++;
                cols.push(c);
            }
            const avg = rows.reduce((a, b) => a + b, 0) / rows.length;
            let varSum = 0;
            for (const r of rows) varSum += (r - avg) * (r - avg);
            for (const c of cols) varSum += (c - avg) * (c - avg);
            return varSum / (rows.length + cols.length);
        },

        // ライン完成まで「あと 1 セル」の数
        nearlyFullLines(board) {
            let n = 0;
            for (let y = 0; y < board.size; y++) {
                let filled = 0;
                for (let x = 0; x < board.size; x++) if (board.grid[y][x] !== 0) filled++;
                if (filled === board.size - 1) n++;
            }
            for (let x = 0; x < board.size; x++) {
                let filled = 0;
                for (let y = 0; y < board.size; y++) if (board.grid[y][x] !== 0) filled++;
                if (filled === board.size - 1) n++;
            }
            return n;
        },

        // 「大型ピース(5cell 以上)が置けるか」を評価
        bigPieceFit(board, bigCellPatterns) {
            let fits = 0;
            for (const shape of bigCellPatterns) {
                if (board.hasAnyPlacement({ cells: shape })) fits++;
            }
            return fits;
        },
    };

    BB.BotEvaluator = Evaluator;
})(window);
