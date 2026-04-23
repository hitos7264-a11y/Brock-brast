/* =========================================================================
 * Block Blast Mobile Ultimate — Board module
 * -------------------------------------------------------------------------
 * 8x8 グリッドベースのゲーム盤を表すクラス。
 * ブロック配置判定、ラインクリア判定、コンボ計算、プレビュー表示などを
 * 全て担当する。モバイル向けに軽量化しつつ、高度な物理描画レイヤーと
 * 連携するためのメタデータ（配置ID, 年齢, 破壊予約, etc.）も保持する。
 * ========================================================================= */
(function (global) {
    'use strict';

    const BOARD_SIZE = 8;
    const EMPTY = 0;

    class Board {
        constructor(size) {
            this.size = size || BOARD_SIZE;
            this.grid = this._createEmptyGrid();
            this.metaGrid = this._createMetaGrid();
            this.lastClearedLines = [];
            this.lastClearedColumns = [];
            this.comboCounter = 0;
            this.maxCombo = 0;
            this.totalLinesCleared = 0;
            this.totalColumnsCleared = 0;
            this.totalBlocksPlaced = 0;
            this.generation = 0;
        }

        _createEmptyGrid() {
            const g = [];
            for (let y = 0; y < this.size; y++) {
                const row = [];
                for (let x = 0; x < this.size; x++) {
                    row.push(EMPTY);
                }
                g.push(row);
            }
            return g;
        }

        _createMetaGrid() {
            const g = [];
            for (let y = 0; y < this.size; y++) {
                const row = [];
                for (let x = 0; x < this.size; x++) {
                    row.push({
                        colorId: 0,
                        blockId: 0,
                        placedAt: 0,
                        pulsing: false,
                        locked: false,
                        special: null,
                        glow: 0,
                    });
                }
                g.push(row);
            }
            return g;
        }

        reset() {
            this.grid = this._createEmptyGrid();
            this.metaGrid = this._createMetaGrid();
            this.lastClearedLines = [];
            this.lastClearedColumns = [];
            this.comboCounter = 0;
            this.totalLinesCleared = 0;
            this.totalColumnsCleared = 0;
            this.totalBlocksPlaced = 0;
            this.generation++;
        }

        inBounds(x, y) {
            return x >= 0 && y >= 0 && x < this.size && y < this.size;
        }

        cellAt(x, y) {
            if (!this.inBounds(x, y)) return null;
            return this.grid[y][x];
        }

        metaAt(x, y) {
            if (!this.inBounds(x, y)) return null;
            return this.metaGrid[y][x];
        }

        isEmpty(x, y) {
            return this.cellAt(x, y) === EMPTY;
        }

        /**
         * 指定したシェイプ(cells 座標配列) を (px, py) に置けるかどうか。
         * cells は [{dx, dy}] の配列で、相対座標。
         */
        canPlace(shape, px, py) {
            if (!shape || !shape.cells) return false;
            for (let i = 0; i < shape.cells.length; i++) {
                const c = shape.cells[i];
                const x = px + c.dx;
                const y = py + c.dy;
                if (!this.inBounds(x, y)) return false;
                if (this.grid[y][x] !== EMPTY) return false;
            }
            return true;
        }

        /**
         * 盤面のどこかに shape を置ける場所があるかどうか。
         */
        hasAnyPlacement(shape) {
            for (let y = 0; y < this.size; y++) {
                for (let x = 0; x < this.size; x++) {
                    if (this.canPlace(shape, x, y)) return true;
                }
            }
            return false;
        }

        /**
         * 複数ピースの「手札」全てを配置可能かを検査し、
         * 1個でも配置できるピースが残っていれば true。
         */
        hasAnyValidMove(hand) {
            if (!hand) return false;
            for (let i = 0; i < hand.length; i++) {
                const p = hand[i];
                if (!p || p.consumed) continue;
                if (this.hasAnyPlacement(p.shape)) return true;
            }
            return false;
        }

        /**
         * 配置可能な位置を全て列挙する（AI や自動配置で使用）。
         */
        listValidPlacements(shape) {
            const out = [];
            for (let y = 0; y < this.size; y++) {
                for (let x = 0; x < this.size; x++) {
                    if (this.canPlace(shape, x, y)) {
                        out.push({ x, y });
                    }
                }
            }
            return out;
        }

        /**
         * shape を (px, py) に置く。
         * 返却: { placedCells, cleared:{lines, columns, squares}, scoreInfo }
         */
        place(shape, px, py, options) {
            options = options || {};
            const colorId = options.colorId || shape.colorId || 1;
            const blockId = options.blockId || shape.id || 0;
            const now = (options.time != null) ? options.time : Date.now();

            if (!this.canPlace(shape, px, py)) {
                return null;
            }

            const placedCells = [];
            for (let i = 0; i < shape.cells.length; i++) {
                const c = shape.cells[i];
                const x = px + c.dx;
                const y = py + c.dy;
                this.grid[y][x] = colorId;
                const m = this.metaGrid[y][x];
                m.colorId = colorId;
                m.blockId = blockId;
                m.placedAt = now;
                m.pulsing = true;
                m.glow = 1.0;
                m.special = c.special || null;
                placedCells.push({ x, y });
            }
            this.totalBlocksPlaced += shape.cells.length;

            // ライン／カラム／3x3 スクエア検出
            const clearedLines = [];
            const clearedColumns = [];
            const clearedSquares = [];

            for (let y = 0; y < this.size; y++) {
                if (this._isRowFull(y)) clearedLines.push(y);
            }
            for (let x = 0; x < this.size; x++) {
                if (this._isColumnFull(x)) clearedColumns.push(x);
            }

            // 3x3 スクエア検出（ボーナスモード）
            if (options.detectSquares !== false) {
                for (let sy = 0; sy <= this.size - 3; sy += 3) {
                    for (let sx = 0; sx <= this.size - 3; sx += 3) {
                        if (this._isSquareFull(sx, sy, 3)) {
                            clearedSquares.push({ x: sx, y: sy, size: 3 });
                        }
                    }
                }
            }

            // クリア適用（実際にセルを空にする）
            const clearedCells = [];
            clearedLines.forEach(y => {
                for (let x = 0; x < this.size; x++) {
                    if (this.grid[y][x] !== EMPTY) {
                        clearedCells.push({ x, y, colorId: this.grid[y][x] });
                        this.grid[y][x] = EMPTY;
                        this._resetMeta(x, y);
                    }
                }
            });
            clearedColumns.forEach(x => {
                for (let y = 0; y < this.size; y++) {
                    if (this.grid[y][x] !== EMPTY) {
                        clearedCells.push({ x, y, colorId: this.grid[y][x] });
                        this.grid[y][x] = EMPTY;
                        this._resetMeta(x, y);
                    }
                }
            });
            clearedSquares.forEach(sq => {
                for (let dy = 0; dy < sq.size; dy++) {
                    for (let dx = 0; dx < sq.size; dx++) {
                        const x = sq.x + dx, y = sq.y + dy;
                        if (this.grid[y][x] !== EMPTY) {
                            clearedCells.push({ x, y, colorId: this.grid[y][x] });
                            this.grid[y][x] = EMPTY;
                            this._resetMeta(x, y);
                        }
                    }
                }
            });

            // スコア
            const linesCount = clearedLines.length;
            const colsCount = clearedColumns.length;
            const sqCount = clearedSquares.length;
            const anyClear = linesCount + colsCount + sqCount > 0;
            if (anyClear) {
                this.comboCounter++;
                if (this.comboCounter > this.maxCombo) this.maxCombo = this.comboCounter;
            } else {
                this.comboCounter = 0;
            }
            this.totalLinesCleared += linesCount;
            this.totalColumnsCleared += colsCount;

            const baseScore = shape.cells.length * 10;
            const lineScore = (linesCount + colsCount) * this.size * 10;
            const squareScore = sqCount * 120;
            const comboBonus = this.comboCounter > 1 ? (this.comboCounter - 1) * 50 : 0;
            const multiClearBonus = ((linesCount + colsCount) >= 2) ? 100 * (linesCount + colsCount - 1) : 0;
            const totalScore = baseScore + lineScore + squareScore + comboBonus + multiClearBonus;

            this.lastClearedLines = clearedLines;
            this.lastClearedColumns = clearedColumns;

            return {
                placedCells,
                clearedCells,
                clearedLines,
                clearedColumns,
                clearedSquares,
                comboCounter: this.comboCounter,
                scoreInfo: {
                    base: baseScore,
                    lines: lineScore,
                    squares: squareScore,
                    combo: comboBonus,
                    multi: multiClearBonus,
                    total: totalScore,
                },
            };
        }

        _resetMeta(x, y) {
            const m = this.metaGrid[y][x];
            m.colorId = 0;
            m.blockId = 0;
            m.placedAt = 0;
            m.pulsing = false;
            m.locked = false;
            m.special = null;
            m.glow = 0;
        }

        _isRowFull(y) {
            for (let x = 0; x < this.size; x++) {
                if (this.grid[y][x] === EMPTY) return false;
            }
            return true;
        }

        _isColumnFull(x) {
            for (let y = 0; y < this.size; y++) {
                if (this.grid[y][x] === EMPTY) return false;
            }
            return true;
        }

        _isSquareFull(sx, sy, size) {
            for (let dy = 0; dy < size; dy++) {
                for (let dx = 0; dx < size; dx++) {
                    if (this.grid[sy + dy][sx + dx] === EMPTY) return false;
                }
            }
            return true;
        }

        countEmpty() {
            let n = 0;
            for (let y = 0; y < this.size; y++) {
                for (let x = 0; x < this.size; x++) {
                    if (this.grid[y][x] === EMPTY) n++;
                }
            }
            return n;
        }

        countFilled() {
            return this.size * this.size - this.countEmpty();
        }

        fillRatio() {
            return this.countFilled() / (this.size * this.size);
        }

        /**
         * 盤面の状態を文字列にしてデバッグ／状態ハッシュ用に返す。
         */
        hash() {
            let s = '';
            for (let y = 0; y < this.size; y++) {
                for (let x = 0; x < this.size; x++) {
                    s += this.grid[y][x];
                }
                s += '|';
            }
            return s;
        }

        /**
         * 盤面を別 Board へ複製（AI の先読みシミュレーション用）。
         */
        clone() {
            const b = new Board(this.size);
            for (let y = 0; y < this.size; y++) {
                for (let x = 0; x < this.size; x++) {
                    b.grid[y][x] = this.grid[y][x];
                }
            }
            b.comboCounter = this.comboCounter;
            b.totalBlocksPlaced = this.totalBlocksPlaced;
            return b;
        }

        /**
         * AI 評価用: 各種ヒューリスティック指標を計算して返す。
         */
        evaluateHeuristics() {
            // 1. 空セル数
            const empty = this.countEmpty();
            // 2. 孤立セル（周囲がすべて埋まった 1 空セル）の数
            let isolated = 0;
            for (let y = 0; y < this.size; y++) {
                for (let x = 0; x < this.size; x++) {
                    if (this.grid[y][x] !== EMPTY) continue;
                    const n = [
                        this.cellAt(x - 1, y),
                        this.cellAt(x + 1, y),
                        this.cellAt(x, y - 1),
                        this.cellAt(x, y + 1),
                    ];
                    const filled = n.filter(v => v != null && v !== EMPTY).length;
                    const edges = n.filter(v => v == null).length;
                    if (filled + edges === 4) isolated++;
                }
            }
            // 3. 最長横連続、最長縦連続（ラインクリアに近い度合い）
            let maxRow = 0, maxCol = 0;
            for (let y = 0; y < this.size; y++) {
                let r = 0;
                for (let x = 0; x < this.size; x++) {
                    if (this.grid[y][x] !== EMPTY) { r++; if (r > maxRow) maxRow = r; } else r = 0;
                }
            }
            for (let x = 0; x < this.size; x++) {
                let c = 0;
                for (let y = 0; y < this.size; y++) {
                    if (this.grid[y][x] !== EMPTY) { c++; if (c > maxCol) maxCol = c; } else c = 0;
                }
            }
            return { empty, isolated, maxRow, maxCol };
        }

        /** 盤の状態を JSON 化（セーブ用） */
        serialize() {
            return {
                size: this.size,
                grid: this.grid.map(r => r.slice()),
                comboCounter: this.comboCounter,
                maxCombo: this.maxCombo,
                totalLinesCleared: this.totalLinesCleared,
                totalColumnsCleared: this.totalColumnsCleared,
                totalBlocksPlaced: this.totalBlocksPlaced,
            };
        }

        /** JSON からリストア */
        deserialize(data) {
            if (!data) return;
            this.size = data.size || BOARD_SIZE;
            this.grid = data.grid.map(r => r.slice());
            this.metaGrid = this._createMetaGrid();
            for (let y = 0; y < this.size; y++) {
                for (let x = 0; x < this.size; x++) {
                    const v = this.grid[y][x];
                    if (v !== EMPTY) {
                        this.metaGrid[y][x].colorId = v;
                        this.metaGrid[y][x].placedAt = Date.now();
                    }
                }
            }
            this.comboCounter = data.comboCounter || 0;
            this.maxCombo = data.maxCombo || 0;
            this.totalLinesCleared = data.totalLinesCleared || 0;
            this.totalColumnsCleared = data.totalColumnsCleared || 0;
            this.totalBlocksPlaced = data.totalBlocksPlaced || 0;
        }
    }

    global.BB = global.BB || {};
    global.BB.Board = Board;
    global.BB.BOARD_SIZE = BOARD_SIZE;
})(window);
