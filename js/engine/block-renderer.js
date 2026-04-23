/**
 * Block Renderer
 * ボード上のブロック描画
 */

class BlockRenderer {
    constructor(ctx) {
        this.ctx = ctx;
        this.blockSize = 0;
        this.gridGap = 2;
    }
    
    setBlockSize(size) {
        this.blockSize = size;
    }
    
    drawBoardGrid(boardSize, cellSize) {
        const ctx = this.ctx;
        ctx.save();
        
        // Cells background
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                const x = c * cellSize;
                const y = r * cellSize;
                
                // Cell background
                ctx.fillStyle = (r + c) % 2 === 0 
                    ? 'rgba(255, 255, 255, 0.03)'
                    : 'rgba(255, 255, 255, 0.06)';
                ctx.fillRect(x, y, cellSize, cellSize);
                
                // Cell border
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
                ctx.lineWidth = 1;
                ctx.strokeRect(x + 0.5, y + 0.5, cellSize - 1, cellSize - 1);
            }
        }
        
        ctx.restore();
    }
    
    drawBlock(x, y, cellSize, colorId, opacity = 1) {
        const texture = BB_BlockRenderer.getTexture(colorId);
        
        this.ctx.save();
        if (opacity < 1) this.ctx.globalAlpha = opacity;
        
        const pad = this.gridGap;
        this.ctx.drawImage(
            texture, 
            x + pad / 2, 
            y + pad / 2, 
            cellSize - pad, 
            cellSize - pad
        );
        
        this.ctx.restore();
    }
    
    drawBlockAt(row, col, cellSize, colorId, opacity = 1) {
        this.drawBlock(col * cellSize, row * cellSize, cellSize, colorId, opacity);
    }
    
    // Draw ghost/preview block
    drawGhost(x, y, cellSize, colorId) {
        const texture = BB_BlockRenderer.getTexture(colorId);
        
        this.ctx.save();
        this.ctx.globalAlpha = 0.4;
        
        const pad = this.gridGap;
        this.ctx.drawImage(
            texture, 
            x + pad / 2, 
            y + pad / 2, 
            cellSize - pad, 
            cellSize - pad
        );
        
        // Overlay pattern
        this.ctx.globalAlpha = 0.6;
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        this.ctx.lineWidth = 2;
        this.ctx.setLineDash([4, 4]);
        this.ctx.strokeRect(x + pad, y + pad, cellSize - pad * 2, cellSize - pad * 2);
        this.ctx.setLineDash([]);
        
        this.ctx.restore();
    }
    
    drawHighlight(x, y, cellSize, color, opacity = 0.3) {
        this.ctx.save();
        this.ctx.globalAlpha = opacity;
        this.ctx.fillStyle = color;
        const pad = this.gridGap;
        this.ctx.fillRect(x + pad / 2, y + pad / 2, cellSize - pad, cellSize - pad);
        this.ctx.restore();
    }
    
    drawShape(shape, startX, startY, cellSize, colorId, opacity = 1) {
        for (let r = 0; r < shape.length; r++) {
            for (let c = 0; c < shape[r].length; c++) {
                if (shape[r][c]) {
                    this.drawBlock(
                        startX + c * cellSize,
                        startY + r * cellSize,
                        cellSize,
                        colorId,
                        opacity
                    );
                }
            }
        }
    }
    
    drawShapeGhost(shape, startX, startY, cellSize, colorId) {
        for (let r = 0; r < shape.length; r++) {
            for (let c = 0; c < shape[r].length; c++) {
                if (shape[r][c]) {
                    this.drawGhost(
                        startX + c * cellSize,
                        startY + r * cellSize,
                        cellSize,
                        colorId
                    );
                }
            }
        }
    }
}
