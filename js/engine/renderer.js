/**
 * Main Game Renderer
 * メインの描画処理
 */

class GameRenderer {
    constructor(boardCanvas, effectsCanvas) {
        this.boardMgr = new CanvasManager(boardCanvas);
        this.effectsMgr = new CanvasManager(effectsCanvas, { alpha: true });
        this.blockRenderer = new BlockRenderer(this.boardMgr.ctx);
        this.particles = new ParticleSystem(this.effectsMgr.ctx);
        this.animations = [];
        this.effects = [];
        
        this.boardSize = 0;
        this.cellSize = 0;
        this.lastTime = performance.now();
        this.dt = 0;
        
        this.resize();
    }
    
    resize() {
        this.boardMgr.autoResize();
        this.effectsMgr.autoResize();
        this.boardSize = this.boardMgr.cssWidth;
        this.cellSize = this.boardSize / 8;
        this.blockRenderer.setBlockSize(this.cellSize);
        BB_STATE.canvas.boardSize = this.boardSize;
        BB_STATE.canvas.blockSize = this.cellSize;
    }
    
    renderBoard(board, options = {}) {
        this.boardMgr.clear();
        this.blockRenderer.drawBoardGrid(this.boardSize, this.cellSize);
        
        if (!board) return;
        
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                const cell = board.getCell(r, c);
                if (cell && !cell.clearing) {
                    this.blockRenderer.drawBlockAt(r, c, this.cellSize, cell.colorId, cell.opacity || 1);
                }
            }
        }
        
        // Preview ghost
        if (options.preview && options.previewValid) {
            const { shape, row, col, colorId } = options.preview;
            for (let r = 0; r < shape.length; r++) {
                for (let c = 0; c < shape[r].length; c++) {
                    if (shape[r][c]) {
                        const pr = row + r;
                        const pc = col + c;
                        if (pr >= 0 && pr < 8 && pc >= 0 && pc < 8) {
                            this.blockRenderer.drawGhost(
                                pc * this.cellSize,
                                pr * this.cellSize,
                                this.cellSize,
                                colorId
                            );
                        }
                    }
                }
            }
        }
        
        // Line preview highlights
        if (options.linePreview) {
            for (const { type, index } of options.linePreview) {
                this.drawLinePreview(type, index);
            }
        }
    }
    
    drawLinePreview(type, index) {
        const ctx = this.boardMgr.ctx;
        ctx.save();
        ctx.fillStyle = 'rgba(251, 191, 36, 0.25)';
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.6)';
        ctx.lineWidth = 2;
        
        if (type === 'row') {
            ctx.fillRect(0, index * this.cellSize, this.boardSize, this.cellSize);
            ctx.strokeRect(0, index * this.cellSize, this.boardSize, this.cellSize);
        } else if (type === 'col') {
            ctx.fillRect(index * this.cellSize, 0, this.cellSize, this.boardSize);
            ctx.strokeRect(index * this.cellSize, 0, this.cellSize, this.boardSize);
        }
        
        ctx.restore();
    }
    
    renderEffects() {
        this.effectsMgr.clear();
        this.particles.render();
        
        // Custom effects
        for (const effect of this.effects) {
            if (effect.render) effect.render(this.effectsMgr.ctx, this.cellSize);
        }
    }
    
    update() {
        const now = performance.now();
        this.dt = Math.min((now - this.lastTime) / 1000, 0.033);
        this.lastTime = now;
        
        this.particles.update(this.dt);
        
        for (let i = this.effects.length - 1; i >= 0; i--) {
            const effect = this.effects[i];
            effect.life = (effect.life || 0) + this.dt;
            if (effect.update) effect.update(this.dt);
            if (effect.dead || effect.life > (effect.maxLife || 1)) {
                this.effects.splice(i, 1);
            }
        }
    }
    
    // Effect shortcuts
    emitLineClearEffect(row, col, colorId) {
        const x = col * this.cellSize + this.cellSize / 2;
        const y = row * this.cellSize + this.cellSize / 2;
        this.particles.emitExplosion(x, y, colorId, 15);
    }
    
    emitPlaceEffect(row, col, colorId) {
        const x = col * this.cellSize + this.cellSize / 2;
        const y = row * this.cellSize + this.cellSize / 2;
        this.particles.emitSparks(x, y, colorId, 4);
    }
    
    emitComboEffect(cx, cy) {
        this.particles.emitConfetti(cx, cy, 30);
    }
    
    clear() {
        this.particles.clear();
        this.effects = [];
    }
}
