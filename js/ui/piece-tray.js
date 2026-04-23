/* =========================================================================
 * Block Blast Mobile Ultimate — Piece Tray UI
 * -------------------------------------------------------------------------
 * 画面下部の「手札トレイ」。3 つのピースを並べて表示し、
 * 消費済みピースはグレーアウト、選択中ピースはハイライトする。
 * Canvas を用いた高解像度プレビュー描画に対応。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class PieceTray {
        constructor(el, game, renderer) {
            this.el = el;
            this.game = game;
            this.renderer = renderer;
            this.slots = [];
            this._build();
            game.on('handUpdated', () => this.refresh());
            game.on('pieceSelected', () => this.refresh());
            game.on('placed', () => this.refresh());
            game.on('start', () => this.refresh());
        }

        _build() {
            this.el.innerHTML = '';
            this.slots = [];
            for (let i = 0; i < 3; i++) {
                const slot = document.createElement('div');
                slot.className = 'piece-slot';
                slot.setAttribute('data-piece-index', i);
                const cv = document.createElement('canvas');
                cv.className = 'piece-canvas';
                cv.width = 220;
                cv.height = 160;
                slot.appendChild(cv);
                this.el.appendChild(slot);
                this.slots.push({ el: slot, canvas: cv });
            }
        }

        refresh() {
            const hand = this.game.hand;
            for (let i = 0; i < this.slots.length; i++) {
                const slot = this.slots[i];
                const p = hand[i];
                slot.el.classList.toggle('consumed', !!(p && p.consumed));
                slot.el.classList.toggle('selected', this.game.selectedIndex === i && !(p && p.consumed));
                slot.el.classList.toggle('empty', !p);
                this._drawPiece(slot.canvas, p);
            }
        }

        _drawPiece(canvas, piece) {
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            if (!piece || piece.consumed) {
                ctx.globalAlpha = 0.25;
            }
            if (!piece) return;
            const cells = piece.shape.cells;
            let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
            cells.forEach(c => {
                if (c.dx < minX) minX = c.dx;
                if (c.dx > maxX) maxX = c.dx;
                if (c.dy < minY) minY = c.dy;
                if (c.dy > maxY) maxY = c.dy;
            });
            const w = maxX - minX + 1;
            const h = maxY - minY + 1;
            const size = Math.min(canvas.width / (w + 1), canvas.height / (h + 1));
            const offsetX = (canvas.width - w * size) / 2;
            const offsetY = (canvas.height - h * size) / 2;
            const color = (BB.COLORS_DATA && BB.COLORS_DATA[piece.colorId]) || { hex: '#6CBBF5' };
            for (const c of cells) {
                const x = offsetX + (c.dx - minX) * size;
                const y = offsetY + (c.dy - minY) * size;
                this._drawGem(ctx, x, y, size, color.hex || '#6CBBF5');
            }
            ctx.globalAlpha = 1;
        }

        _drawGem(ctx, x, y, size, hex) {
            const pad = size * 0.06;
            const r = size * 0.18;
            const x2 = x + size - pad, y2 = y + size - pad;
            ctx.save();
            // 背面シャドウ
            ctx.fillStyle = 'rgba(0,0,0,0.25)';
            this._roundRectPath(ctx, x + pad + 2, y + pad + 2, size - pad * 2, size - pad * 2, r);
            ctx.fill();
            // 本体
            const grad = ctx.createLinearGradient(x, y, x2, y2);
            grad.addColorStop(0, this._lighten(hex, 0.25));
            grad.addColorStop(1, this._darken(hex, 0.15));
            ctx.fillStyle = grad;
            this._roundRectPath(ctx, x + pad, y + pad, size - pad * 2, size - pad * 2, r);
            ctx.fill();
            // ハイライト
            ctx.fillStyle = 'rgba(255,255,255,0.3)';
            this._roundRectPath(ctx, x + pad + size * 0.1, y + pad + size * 0.1, size * 0.4, size * 0.18, r * 0.6);
            ctx.fill();
            ctx.restore();
        }

        _roundRectPath(ctx, x, y, w, h, r) {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.lineTo(x + w - r, y);
            ctx.arcTo(x + w, y, x + w, y + r, r);
            ctx.lineTo(x + w, y + h - r);
            ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
            ctx.lineTo(x + r, y + h);
            ctx.arcTo(x, y + h, x, y + h - r, r);
            ctx.lineTo(x, y + r);
            ctx.arcTo(x, y, x + r, y, r);
            ctx.closePath();
        }

        _lighten(hex, amount) {
            const c = this._parseHex(hex);
            return this._rgbToHex(
                Math.min(255, c.r + 255 * amount),
                Math.min(255, c.g + 255 * amount),
                Math.min(255, c.b + 255 * amount)
            );
        }
        _darken(hex, amount) {
            const c = this._parseHex(hex);
            return this._rgbToHex(
                Math.max(0, c.r - 255 * amount),
                Math.max(0, c.g - 255 * amount),
                Math.max(0, c.b - 255 * amount)
            );
        }
        _parseHex(hex) {
            const h = hex.replace('#', '');
            return { r: parseInt(h.substr(0, 2), 16), g: parseInt(h.substr(2, 2), 16), b: parseInt(h.substr(4, 2), 16) };
        }
        _rgbToHex(r, g, b) {
            return '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
        }
    }

    BB.PieceTray = PieceTray;
})(window);
