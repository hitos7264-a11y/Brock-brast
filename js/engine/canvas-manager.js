/**
 * Canvas Manager
 * Canvas要素の管理とリサイズ処理
 */

class CanvasManager {
    constructor(canvas, options = {}) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d', { alpha: options.alpha !== false });
        this.dpr = BB_Utils.getDPR();
        this.width = 0;
        this.height = 0;
        this.cssWidth = 0;
        this.cssHeight = 0;
        this.onResize = options.onResize || null;
    }
    
    resize(cssWidth, cssHeight) {
        this.cssWidth = cssWidth;
        this.cssHeight = cssHeight;
        this.width = Math.floor(cssWidth * this.dpr);
        this.height = Math.floor(cssHeight * this.dpr);
        
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        this.canvas.style.width = cssWidth + 'px';
        this.canvas.style.height = cssHeight + 'px';
        
        this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        
        if (this.onResize) {
            this.onResize(cssWidth, cssHeight);
        }
    }
    
    autoResize() {
        const rect = this.canvas.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
            this.resize(rect.width, rect.height);
        }
    }
    
    clear() {
        this.ctx.clearRect(0, 0, this.cssWidth, this.cssHeight);
    }
    
    fill(color) {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(0, 0, this.cssWidth, this.cssHeight);
    }
    
    save() { this.ctx.save(); }
    restore() { this.ctx.restore(); }
}
