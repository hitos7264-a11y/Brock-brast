/* =========================================================================
 * Block Blast Mobile Ultimate — Drag Controller
 * -------------------------------------------------------------------------
 * プレイヤーがピースを盤面にドラッグする動作を一元制御する。
 *  - TouchInput と GameManager、Renderer を繋ぐ。
 *  - ピースを掴んだ際に指の上に「持ち上げた」ゴースト表示を出す。
 *  - 盤面上でスナップするべきセル座標を計算。
 *  - 配置可能ならハイライト表示、不可なら赤系ハイライト。
 * ========================================================================= */
(function (global) {
    'use strict';

    const BB = global.BB || (global.BB = {});

    class DragController {
        constructor(opts) {
            this.game = opts.game;
            this.touch = opts.touch;
            this.boardEl = opts.boardEl;
            this.trayEl = opts.trayEl;
            this.renderer = opts.renderer;
            this.state = {
                dragging: false,
                pieceIndex: -1,
                piece: null,
                fingerX: 0,
                fingerY: 0,
                cellX: -1,
                cellY: -1,
                valid: false,
                liftOffset: -40, // 指の少し上に表示する
            };
            this._bindEvents();
        }

        _bindEvents() {
            this.touch.addListener('down', (p) => this._handleDown(p));
            this.touch.addListener('dragstart', (p) => this._handleDragStart(p));
            this.touch.addListener('dragmove', (p) => this._handleDragMove(p));
            this.touch.addListener('dragend', (p) => this._handleDragEnd(p));
            this.touch.addListener('tap', (p) => this._handleTap(p));
            this.touch.addListener('longpress', (p) => this._handleLongPress(p));
            this.touch.addListener('cancel', () => this._cancelDrag());
        }

        _boardRect() {
            return this.boardEl.getBoundingClientRect();
        }

        _pixelToCell(clientX, clientY) {
            const rect = this._boardRect();
            const localX = clientX - rect.left;
            const localY = clientY - rect.top;
            const cellW = rect.width / this.game.board.size;
            const cellH = rect.height / this.game.board.size;
            const cx = Math.floor(localX / cellW);
            const cy = Math.floor(localY / cellH);
            return { x: cx, y: cy, localX, localY };
        }

        _detectPieceFromTray(clientX, clientY) {
            // トレイの要素の位置からピースインデックスを特定する
            if (!this.trayEl) return -1;
            const children = this.trayEl.querySelectorAll('[data-piece-index]');
            for (const c of children) {
                const r = c.getBoundingClientRect();
                if (clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom) {
                    const idx = parseInt(c.getAttribute('data-piece-index'), 10);
                    if (!isNaN(idx)) return idx;
                }
            }
            return -1;
        }

        _handleDown(p) {
            // マルチタッチの最初のタッチで掴むかどうか判定
            if (this.state.dragging) return;
            // 座標は boardEl 基準なので、ドキュメント座標に戻す
            const rect = this.boardEl.getBoundingClientRect();
            const clientX = p.x + rect.left;
            const clientY = p.y + rect.top;
            const idx = this._detectPieceFromTray(clientX, clientY);
            if (idx >= 0) {
                const piece = this.game.hand[idx];
                if (piece && !piece.consumed) {
                    this.state.pendingPieceIndex = idx;
                    this.state.pendingPiece = piece;
                }
            } else {
                this.state.pendingPieceIndex = -1;
                this.state.pendingPiece = null;
            }
        }

        _handleDragStart(p) {
            if (this.state.pendingPieceIndex >= 0 && this.state.pendingPiece) {
                this.state.dragging = true;
                this.state.pieceIndex = this.state.pendingPieceIndex;
                this.state.piece = this.state.pendingPiece;
                this.game.selectPiece(this.state.pieceIndex);
                this._updateDragPosition(p);
                this.renderer && this.renderer.setDragging && this.renderer.setDragging(this.state);
            }
        }

        _handleDragMove(p) {
            if (!this.state.dragging) return;
            this._updateDragPosition(p);
        }

        _updateDragPosition(p) {
            const rect = this._boardRect();
            this.state.fingerX = p.x + rect.left;
            this.state.fingerY = p.y + rect.top;
            const cell = this._pixelToCell(this.state.fingerX, this.state.fingerY + this.state.liftOffset);
            this.state.cellX = cell.x;
            this.state.cellY = cell.y;
            // ピースの基準セル (0,0) の位置を揃える
            // 既に shape.cells の最小 dx, dy は 0 が前提
            this.state.valid = this.game.board.canPlace(this.state.piece.shape, cell.x, cell.y);
            this.renderer && this.renderer.setDragging && this.renderer.setDragging(this.state);
        }

        _handleDragEnd(p) {
            if (!this.state.dragging) {
                this.state.pendingPieceIndex = -1;
                this.state.pendingPiece = null;
                return;
            }
            if (this.state.valid && this.state.piece) {
                this.game.placeSelectedAt(this.state.cellX, this.state.cellY);
            }
            this._cancelDrag();
        }

        _cancelDrag() {
            this.state.dragging = false;
            this.state.pieceIndex = -1;
            this.state.piece = null;
            this.state.cellX = -1;
            this.state.cellY = -1;
            this.state.pendingPieceIndex = -1;
            this.state.pendingPiece = null;
            this.renderer && this.renderer.setDragging && this.renderer.setDragging(null);
        }

        _handleTap(p) {
            // タップでピースを選択／解除し、タップ先の盤面にセルがあればそこに置く
            const rect = this.boardEl.getBoundingClientRect();
            const clientX = p.x + rect.left;
            const clientY = p.y + rect.top;
            const idx = this._detectPieceFromTray(clientX, clientY);
            if (idx >= 0) {
                if (this.game.selectedIndex === idx) {
                    this.game.selectPiece(-1);
                } else {
                    this.game.selectPiece(idx);
                }
                return;
            }
            // 盤面タップで配置
            const cell = this._pixelToCell(clientX, clientY);
            if (this.game.selectedIndex >= 0 && cell.x >= 0 && cell.x < this.game.board.size && cell.y >= 0 && cell.y < this.game.board.size) {
                this.game.placeSelectedAt(cell.x, cell.y);
            }
        }

        _handleLongPress(p) {
            // 長押しで「ヒント表示」などを出せる。ここでは現在選択ピースの最適配置を描画に渡す。
            if (this.game.selectedIndex < 0) return;
            const piece = this.game.hand[this.game.selectedIndex];
            if (!piece) return;
            const placements = this.game.board.listValidPlacements(piece.shape);
            if (placements.length === 0) return;
            const hint = placements[Math.floor(placements.length / 2)];
            this.renderer && this.renderer.setHintCell && this.renderer.setHintCell(hint);
        }
    }

    BB.DragController = DragController;
})(window);
