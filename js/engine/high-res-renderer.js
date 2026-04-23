/**
 * High-Resolution Block Renderer
 * 超高解像度ブロックレンダリング
 * 各ブロックは事前レンダリングされたテクスチャキャッシュを使用
 */

class HighResBlockRenderer {
    constructor() {
        this.cache = new Map();
        this.resolution = BB_STATE.settings.resolution || 128;
        this.style = BB_STATE.settings.blockStyle || 'classic';
        this.quality = BB_STATE.settings.quality || 'high';
    }
    
    setStyle(style) {
        this.style = style;
        this.clearCache();
    }
    
    setResolution(res) {
        this.resolution = res;
        this.clearCache();
    }
    
    clearCache() {
        this.cache.clear();
    }
    
    /**
     * ブロックのテクスチャを取得（キャッシュ利用）
     */
    getTexture(colorId, style = null) {
        style = style || this.style;
        const key = `${colorId}_${style}_${this.resolution}`;
        if (this.cache.has(key)) return this.cache.get(key);
        
        const canvas = this.renderBlock(colorId, style, this.resolution);
        this.cache.set(key, canvas);
        return canvas;
    }
    
    /**
     * ブロックを描画（スタイル別）
     */
    renderBlock(colorId, style, size) {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        
        const color = BB_COLORS.getById(colorId) || BB_COLORS.palette[0];
        
        switch (style) {
            case 'classic': this.drawClassic(ctx, size, color); break;
            case 'gradient': this.drawGradient(ctx, size, color); break;
            case 'neon': this.drawNeon(ctx, size, color); break;
            case 'crystal': this.drawCrystal(ctx, size, color); break;
            case 'wood': this.drawWood(ctx, size, color); break;
            case 'metal': this.drawMetal(ctx, size, color); break;
            case 'glass': this.drawGlass(ctx, size, color); break;
            case 'holographic': this.drawHolographic(ctx, size, color); break;
            case 'pixel': this.drawPixel(ctx, size, color); break;
            case 'candy': this.drawCandy(ctx, size, color); break;
            case 'galaxy': this.drawGalaxy(ctx, size, color); break;
            case 'fire': this.drawFire(ctx, size, color); break;
            default: this.drawClassic(ctx, size, color);
        }
        
        return canvas;
    }
    
    // ===== Classic Style =====
    drawClassic(ctx, size, color) {
        const r = size * 0.1;
        
        // Main body
        ctx.fillStyle = color.base;
        this.roundRect(ctx, 0, 0, size, size, r);
        ctx.fill();
        
        // Top highlight
        const topGrad = ctx.createLinearGradient(0, 0, 0, size * 0.5);
        topGrad.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
        topGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = topGrad;
        this.roundRect(ctx, size * 0.08, size * 0.08, size * 0.84, size * 0.4, r * 0.5);
        ctx.fill();
        
        // Bottom shadow
        const botGrad = ctx.createLinearGradient(0, size * 0.5, 0, size);
        botGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
        botGrad.addColorStop(1, 'rgba(0, 0, 0, 0.35)');
        ctx.fillStyle = botGrad;
        this.roundRect(ctx, 0, 0, size, size, r);
        ctx.fill();
        
        // Border
        ctx.strokeStyle = color.dark;
        ctx.lineWidth = size * 0.04;
        this.roundRect(ctx, size * 0.02, size * 0.02, size * 0.96, size * 0.96, r);
        ctx.stroke();
        
        // Inner highlight line
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = size * 0.02;
        this.roundRect(ctx, size * 0.1, size * 0.1, size * 0.8, size * 0.8, r * 0.6);
        ctx.stroke();
    }
    
    // ===== Gradient Style =====
    drawGradient(ctx, size, color) {
        const r = size * 0.12;
        
        const grad = ctx.createLinearGradient(0, 0, size, size);
        grad.addColorStop(0, color.light);
        grad.addColorStop(0.5, color.base);
        grad.addColorStop(1, color.dark);
        
        ctx.fillStyle = grad;
        this.roundRect(ctx, 0, 0, size, size, r);
        ctx.fill();
        
        // Glossy highlight
        const hlGrad = ctx.createLinearGradient(0, 0, 0, size * 0.4);
        hlGrad.addColorStop(0, 'rgba(255, 255, 255, 0.5)');
        hlGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = hlGrad;
        this.roundRect(ctx, size * 0.1, size * 0.08, size * 0.8, size * 0.35, r * 0.5);
        ctx.fill();
        
        ctx.strokeStyle = color.dark;
        ctx.lineWidth = size * 0.03;
        this.roundRect(ctx, size * 0.015, size * 0.015, size * 0.97, size * 0.97, r);
        ctx.stroke();
    }
    
    // ===== Neon Style =====
    drawNeon(ctx, size, color) {
        const r = size * 0.1;
        
        // Dark background
        ctx.fillStyle = '#0a0a0a';
        this.roundRect(ctx, 0, 0, size, size, r);
        ctx.fill();
        
        // Glow effect
        for (let i = 0; i < 3; i++) {
            ctx.shadowBlur = size * (0.15 + i * 0.1);
            ctx.shadowColor = color.base;
            ctx.strokeStyle = color.light;
            ctx.lineWidth = size * 0.06;
            this.roundRect(ctx, size * 0.15, size * 0.15, size * 0.7, size * 0.7, r * 0.7);
            ctx.stroke();
        }
        
        ctx.shadowBlur = 0;
        
        // Inner bright core
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = size * 0.02;
        this.roundRect(ctx, size * 0.2, size * 0.2, size * 0.6, size * 0.6, r * 0.5);
        ctx.stroke();
        
        // Outer border glow
        ctx.shadowBlur = size * 0.2;
        ctx.shadowColor = color.base;
        ctx.strokeStyle = color.base;
        ctx.lineWidth = size * 0.03;
        this.roundRect(ctx, size * 0.04, size * 0.04, size * 0.92, size * 0.92, r);
        ctx.stroke();
        ctx.shadowBlur = 0;
    }
    
    // ===== Crystal Style =====
    drawCrystal(ctx, size, color) {
        const r = size * 0.08;
        
        // Main facet
        const grad = ctx.createLinearGradient(0, 0, size, size);
        grad.addColorStop(0, BB_Utils.mixColors(color.light, '#ffffff', 0.3));
        grad.addColorStop(0.5, color.base);
        grad.addColorStop(1, color.dark);
        ctx.fillStyle = grad;
        this.roundRect(ctx, 0, 0, size, size, r);
        ctx.fill();
        
        // Facet lines (crystal effect)
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = size * 0.015;
        ctx.beginPath();
        ctx.moveTo(size * 0.5, size * 0.1);
        ctx.lineTo(size * 0.1, size * 0.5);
        ctx.lineTo(size * 0.5, size * 0.9);
        ctx.lineTo(size * 0.9, size * 0.5);
        ctx.closePath();
        ctx.stroke();
        
        // Diamond core
        const coreGrad = ctx.createRadialGradient(size * 0.5, size * 0.5, 0, size * 0.5, size * 0.5, size * 0.3);
        coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.6)');
        coreGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.moveTo(size * 0.5, size * 0.15);
        ctx.lineTo(size * 0.15, size * 0.5);
        ctx.lineTo(size * 0.5, size * 0.85);
        ctx.lineTo(size * 0.85, size * 0.5);
        ctx.closePath();
        ctx.fill();
        
        // Sparkle highlights
        this.drawSparkle(ctx, size * 0.3, size * 0.3, size * 0.1);
        this.drawSparkle(ctx, size * 0.7, size * 0.65, size * 0.07);
        
        // Border
        ctx.strokeStyle = color.dark;
        ctx.lineWidth = size * 0.02;
        this.roundRect(ctx, size * 0.01, size * 0.01, size * 0.98, size * 0.98, r);
        ctx.stroke();
    }
    
    // ===== Wood Style =====
    drawWood(ctx, size, color) {
        const r = size * 0.05;
        
        // Wood base
        const grad = ctx.createLinearGradient(0, 0, 0, size);
        grad.addColorStop(0, BB_Utils.shadeColor(color.base, 20));
        grad.addColorStop(1, BB_Utils.shadeColor(color.base, -20));
        ctx.fillStyle = grad;
        this.roundRect(ctx, 0, 0, size, size, r);
        ctx.fill();
        
        // Wood grain
        ctx.save();
        ctx.beginPath();
        this.roundRect(ctx, 0, 0, size, size, r);
        ctx.clip();
        
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
        ctx.lineWidth = size * 0.008;
        for (let i = 0; i < 8; i++) {
            const y = (i / 8) * size + Math.sin(i) * size * 0.04;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.bezierCurveTo(size * 0.25, y + size * 0.04, size * 0.75, y - size * 0.04, size, y);
            ctx.stroke();
        }
        
        // Knots
        const knotGrad = ctx.createRadialGradient(size * 0.3, size * 0.4, 0, size * 0.3, size * 0.4, size * 0.15);
        knotGrad.addColorStop(0, 'rgba(0, 0, 0, 0.5)');
        knotGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = knotGrad;
        ctx.beginPath();
        ctx.arc(size * 0.3, size * 0.4, size * 0.15, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
        
        // Border (wood frame)
        ctx.strokeStyle = BB_Utils.shadeColor(color.base, -40);
        ctx.lineWidth = size * 0.04;
        this.roundRect(ctx, size * 0.02, size * 0.02, size * 0.96, size * 0.96, r);
        ctx.stroke();
    }
    
    // ===== Metal Style =====
    drawMetal(ctx, size, color) {
        const r = size * 0.08;
        
        // Metallic gradient
        const grad = ctx.createLinearGradient(0, 0, 0, size);
        grad.addColorStop(0, color.light);
        grad.addColorStop(0.3, '#f0f0f0');
        grad.addColorStop(0.5, color.base);
        grad.addColorStop(0.7, color.dark);
        grad.addColorStop(1, color.base);
        ctx.fillStyle = grad;
        this.roundRect(ctx, 0, 0, size, size, r);
        ctx.fill();
        
        // Horizontal shine
        const shineGrad = ctx.createLinearGradient(0, size * 0.3, 0, size * 0.45);
        shineGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        shineGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.7)');
        shineGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = shineGrad;
        ctx.fillRect(size * 0.1, size * 0.3, size * 0.8, size * 0.15);
        
        // Rivets (corners)
        const rivetSize = size * 0.08;
        const positions = [
            [size * 0.15, size * 0.15],
            [size * 0.85, size * 0.15],
            [size * 0.15, size * 0.85],
            [size * 0.85, size * 0.85]
        ];
        positions.forEach(([x, y]) => {
            const rg = ctx.createRadialGradient(x - rivetSize * 0.3, y - rivetSize * 0.3, 0, x, y, rivetSize);
            rg.addColorStop(0, '#ffffff');
            rg.addColorStop(0.5, color.base);
            rg.addColorStop(1, color.dark);
            ctx.fillStyle = rg;
            ctx.beginPath();
            ctx.arc(x, y, rivetSize, 0, Math.PI * 2);
            ctx.fill();
        });
        
        // Border
        ctx.strokeStyle = color.dark;
        ctx.lineWidth = size * 0.03;
        this.roundRect(ctx, size * 0.015, size * 0.015, size * 0.97, size * 0.97, r);
        ctx.stroke();
    }
    
    // ===== Glass Style =====
    drawGlass(ctx, size, color) {
        const r = size * 0.12;
        
        // Glass base (transparent color)
        ctx.fillStyle = BB_Utils.rgba(color.base, 0.7);
        this.roundRect(ctx, 0, 0, size, size, r);
        ctx.fill();
        
        // Inner gradient
        const grad = ctx.createLinearGradient(0, 0, 0, size);
        grad.addColorStop(0, BB_Utils.rgba(color.light, 0.5));
        grad.addColorStop(0.5, BB_Utils.rgba(color.base, 0.3));
        grad.addColorStop(1, BB_Utils.rgba(color.dark, 0.5));
        ctx.fillStyle = grad;
        this.roundRect(ctx, 0, 0, size, size, r);
        ctx.fill();
        
        // Top highlight (glass shine)
        const hlGrad = ctx.createLinearGradient(0, 0, 0, size * 0.5);
        hlGrad.addColorStop(0, 'rgba(255, 255, 255, 0.6)');
        hlGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = hlGrad;
        this.roundRect(ctx, size * 0.08, size * 0.08, size * 0.84, size * 0.35, r * 0.5);
        ctx.fill();
        
        // Side reflection
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        this.roundRect(ctx, size * 0.08, size * 0.15, size * 0.15, size * 0.7, r * 0.3);
        ctx.fill();
        
        // Bright border
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = size * 0.02;
        this.roundRect(ctx, size * 0.02, size * 0.02, size * 0.96, size * 0.96, r);
        ctx.stroke();
    }
    
    // ===== Holographic Style =====
    drawHolographic(ctx, size, color) {
        const r = size * 0.1;
        
        // Rainbow gradient base
        const grad = ctx.createLinearGradient(0, 0, size, size);
        const colors = ['#ff00ff', '#00ffff', '#ffff00', '#ff00ff', '#00ffff'];
        colors.forEach((c, i) => grad.addColorStop(i / (colors.length - 1), c));
        ctx.fillStyle = grad;
        this.roundRect(ctx, 0, 0, size, size, r);
        ctx.fill();
        
        // Overlay color
        ctx.fillStyle = BB_Utils.rgba(color.base, 0.3);
        this.roundRect(ctx, 0, 0, size, size, r);
        ctx.fill();
        
        // Metallic stripes
        ctx.save();
        this.roundRect(ctx, 0, 0, size, size, r);
        ctx.clip();
        
        for (let i = -size; i < size * 2; i += size * 0.15) {
            const stripeGrad = ctx.createLinearGradient(i, 0, i + size * 0.1, 0);
            stripeGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
            stripeGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.4)');
            stripeGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.fillStyle = stripeGrad;
            ctx.save();
            ctx.translate(i, 0);
            ctx.rotate(Math.PI / 6);
            ctx.fillRect(0, -size, size * 0.1, size * 3);
            ctx.restore();
        }
        
        ctx.restore();
        
        // Border
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.lineWidth = size * 0.02;
        this.roundRect(ctx, size * 0.02, size * 0.02, size * 0.96, size * 0.96, r);
        ctx.stroke();
    }
    
    // ===== Pixel Style =====
    drawPixel(ctx, size, color) {
        ctx.imageSmoothingEnabled = false;
        
        // Solid color
        ctx.fillStyle = color.base;
        ctx.fillRect(0, 0, size, size);
        
        // Light pixels (top-left)
        ctx.fillStyle = color.light;
        const px = size / 8;
        for (let i = 0; i < 8; i++) {
            ctx.fillRect(0, i * px, px, px);
        }
        for (let i = 0; i < 8; i++) {
            ctx.fillRect(i * px, 0, px, px);
        }
        
        // Dark pixels (bottom-right)
        ctx.fillStyle = color.dark;
        for (let i = 0; i < 8; i++) {
            ctx.fillRect(7 * px, i * px, px, px);
        }
        for (let i = 0; i < 8; i++) {
            ctx.fillRect(i * px, 7 * px, px, px);
        }
        
        // Corner highlights
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, px, px);
        ctx.fillStyle = '#000000';
        ctx.fillRect(7 * px, 7 * px, px, px);
    }
    
    // ===== Candy Style =====
    drawCandy(ctx, size, color) {
        const r = size * 0.25;
        
        // Glossy candy
        const grad = ctx.createRadialGradient(size * 0.35, size * 0.35, 0, size * 0.5, size * 0.5, size * 0.6);
        grad.addColorStop(0, BB_Utils.mixColors(color.light, '#ffffff', 0.5));
        grad.addColorStop(0.4, color.light);
        grad.addColorStop(0.8, color.base);
        grad.addColorStop(1, color.dark);
        ctx.fillStyle = grad;
        this.roundRect(ctx, 0, 0, size, size, r);
        ctx.fill();
        
        // Large highlight
        const hlGrad = ctx.createRadialGradient(size * 0.3, size * 0.25, 0, size * 0.3, size * 0.25, size * 0.3);
        hlGrad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
        hlGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = hlGrad;
        ctx.beginPath();
        ctx.ellipse(size * 0.3, size * 0.25, size * 0.2, size * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Small highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.beginPath();
        ctx.arc(size * 0.7, size * 0.7, size * 0.05, 0, Math.PI * 2);
        ctx.fill();
        
        // Border
        ctx.strokeStyle = color.dark;
        ctx.lineWidth = size * 0.02;
        this.roundRect(ctx, size * 0.015, size * 0.015, size * 0.97, size * 0.97, r);
        ctx.stroke();
    }
    
    // ===== Galaxy Style =====
    drawGalaxy(ctx, size, color) {
        const r = size * 0.1;
        
        // Deep space background
        const grad = ctx.createRadialGradient(size * 0.5, size * 0.5, 0, size * 0.5, size * 0.5, size * 0.7);
        grad.addColorStop(0, BB_Utils.mixColors(color.base, '#4c1d95', 0.5));
        grad.addColorStop(0.5, '#1e1b4b');
        grad.addColorStop(1, '#000000');
        ctx.fillStyle = grad;
        this.roundRect(ctx, 0, 0, size, size, r);
        ctx.fill();
        
        ctx.save();
        this.roundRect(ctx, 0, 0, size, size, r);
        ctx.clip();
        
        // Nebula clouds
        const nebulaGrad1 = ctx.createRadialGradient(size * 0.3, size * 0.4, 0, size * 0.3, size * 0.4, size * 0.4);
        nebulaGrad1.addColorStop(0, BB_Utils.rgba(color.base, 0.6));
        nebulaGrad1.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = nebulaGrad1;
        ctx.fillRect(0, 0, size, size);
        
        const nebulaGrad2 = ctx.createRadialGradient(size * 0.75, size * 0.6, 0, size * 0.75, size * 0.6, size * 0.3);
        nebulaGrad2.addColorStop(0, BB_Utils.rgba(color.light, 0.4));
        nebulaGrad2.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = nebulaGrad2;
        ctx.fillRect(0, 0, size, size);
        
        // Stars
        ctx.fillStyle = '#ffffff';
        const stars = 20;
        const rng = new BB_Random(colorId => 123);
        for (let i = 0; i < stars; i++) {
            const sx = (i * 73) % size;
            const sy = (i * 137) % size;
            const starSize = 0.5 + ((i * 13) % 10) * 0.15;
            ctx.globalAlpha = 0.3 + ((i * 7) % 10) * 0.07;
            ctx.beginPath();
            ctx.arc(sx, sy, starSize, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        
        // Big stars with glow
        this.drawSparkle(ctx, size * 0.2, size * 0.7, size * 0.08);
        this.drawSparkle(ctx, size * 0.6, size * 0.3, size * 0.05);
        
        ctx.restore();
        
        ctx.strokeStyle = BB_Utils.rgba(color.base, 0.8);
        ctx.lineWidth = size * 0.02;
        this.roundRect(ctx, size * 0.015, size * 0.015, size * 0.97, size * 0.97, r);
        ctx.stroke();
    }
    
    // ===== Fire Style =====
    drawFire(ctx, size, color) {
        const r = size * 0.1;
        
        // Fire gradient
        const grad = ctx.createLinearGradient(0, 0, 0, size);
        grad.addColorStop(0, '#fef3c7');
        grad.addColorStop(0.3, '#fbbf24');
        grad.addColorStop(0.5, '#f97316');
        grad.addColorStop(0.8, '#dc2626');
        grad.addColorStop(1, '#7f1d1d');
        ctx.fillStyle = grad;
        this.roundRect(ctx, 0, 0, size, size, r);
        ctx.fill();
        
        ctx.save();
        this.roundRect(ctx, 0, 0, size, size, r);
        ctx.clip();
        
        // Fire flickers
        for (let i = 0; i < 5; i++) {
            const fx = size * (0.2 + i * 0.15);
            const fy = size * (0.3 + (i % 2) * 0.2);
            const fSize = size * 0.15;
            
            const flickerGrad = ctx.createRadialGradient(fx, fy, 0, fx, fy, fSize);
            flickerGrad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
            flickerGrad.addColorStop(0.5, 'rgba(251, 191, 36, 0.5)');
            flickerGrad.addColorStop(1, 'rgba(249, 115, 22, 0)');
            ctx.fillStyle = flickerGrad;
            ctx.beginPath();
            ctx.arc(fx, fy, fSize, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
        
        // Glow border
        ctx.shadowBlur = size * 0.2;
        ctx.shadowColor = '#f97316';
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = size * 0.03;
        this.roundRect(ctx, size * 0.015, size * 0.015, size * 0.97, size * 0.97, r);
        ctx.stroke();
        ctx.shadowBlur = 0;
    }
    
    // ===== Utility Methods =====
    roundRect(ctx, x, y, w, h, r) {
        r = Math.min(r, w / 2, h / 2);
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
    
    drawSparkle(ctx, x, y, size) {
        ctx.save();
        ctx.translate(x, y);
        
        // Cross sparkle
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, size);
        grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
        grad.addColorStop(0.3, 'rgba(255, 255, 255, 0.8)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = grad;
        
        // Horizontal
        ctx.beginPath();
        ctx.moveTo(-size, 0);
        ctx.quadraticCurveTo(0, -size * 0.1, size, 0);
        ctx.quadraticCurveTo(0, size * 0.1, -size, 0);
        ctx.fill();
        
        // Vertical
        ctx.beginPath();
        ctx.moveTo(0, -size);
        ctx.quadraticCurveTo(-size * 0.1, 0, 0, size);
        ctx.quadraticCurveTo(size * 0.1, 0, 0, -size);
        ctx.fill();
        
        // Center dot
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.15, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
}

// Global instance
const BB_BlockRenderer = new HighResBlockRenderer();
