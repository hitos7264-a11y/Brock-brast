/* =========================================================================
 * Block Blast Mobile Ultimate — Line Detector
 * -------------------------------------------------------------------------
 * Board.place() 内でラインクリア判定を実装しているため、単体での検出
 * ロジックを補助的に提供する（プレビュー用）。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    const LineDetector = {
        detect(grid) {
            const size = grid.length;
            const lines = [];
            const cols = [];
            for (let y = 0; y < size; y++) {
                let full = true;
                for (let x = 0; x < size; x++) { if (grid[y][x] === 0) { full = false; break; } }
                if (full) lines.push(y);
            }
            for (let x = 0; x < size; x++) {
                let full = true;
                for (let y = 0; y < size; y++) { if (grid[y][x] === 0) { full = false; break; } }
                if (full) cols.push(x);
            }
            return { lines, cols };
        },
        // 仮配置プレビュー（ドラッグ中に光るセルを計算）
        previewAfterPlacement(board, shape, px, py) {
            if (!board.canPlace(shape, px, py)) return { lines: [], cols: [], cells: [] };
            const sim = board.clone();
            sim.place(shape, px, py, { colorId: 9, time: 0 });
            const det = this.detect(sim.grid);
            const cells = [];
            det.lines.forEach(y => { for (let x = 0; x < sim.size; x++) cells.push({ x, y }); });
            det.cols.forEach(x => { for (let y = 0; y < sim.size; y++) cells.push({ x, y }); });
            return { lines: det.lines, cols: det.cols, cells };
        }
    };

    BB.LineDetector = LineDetector;
})(window);
