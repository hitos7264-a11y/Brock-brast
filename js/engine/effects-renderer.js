/**
 * Effects Renderer
 * 高度エフェクト（ショックウェーブ、雷、オーラ等）
 */

class EffectsRenderer {
    constructor(ctx) {
        this.ctx = ctx;
        this.effects = [];
    }
    
    addEffect(effect) {
        effect.life = 0;
        effect.dead = false;
        this.effects.push(effect);
        return effect;
    }
    
    // Shockwave expanding ring
    shockwave(x, y, options = {}) {
        return this.addEffect({
            type: 'shockwave',
            x, y,
            maxRadius: options.maxRadius || 200,
            color: options.color || '#ffffff',
            thickness: options.thickness || 8,
            duration: options.duration || 0.8,
            update(dt) { this.life += dt; },
            render: (ctx) => {
                const t = this.effects[this.effects.length - 1]?.life / (options.duration || 0.8);
                if (!t) return;
            }
        });
    }
    
    update(dt) {
        for (let i = this.effects.length - 1; i >= 0; i--) {
            const e = this.effects[i];
            if (e.update) e.update(dt);
            if (e.life > e.duration) e.dead = true;
            if (e.dead) this.effects.splice(i, 1);
        }
    }
    
    render() {
        const ctx = this.ctx;
        for (const e of this.effects) {
            this.renderEffect(e);
        }
    }
    
    renderEffect(e) {
        const ctx = this.ctx;
        ctx.save();
        
        const t = BB_Utils.clamp(e.life / e.duration, 0, 1);
        
        switch (e.type) {
            case 'shockwave': {
                const radius = e.maxRadius * BB_Utils.easeOutCubic(t);
                const alpha = 1 - t;
                ctx.globalAlpha = alpha;
                ctx.strokeStyle = e.color;
                ctx.lineWidth = e.thickness * (1 - t);
                ctx.shadowBlur = 20;
                ctx.shadowColor = e.color;
                ctx.beginPath();
                ctx.arc(e.x, e.y, radius, 0, Math.PI * 2);
                ctx.stroke();
                break;
            }
            case 'ripple': {
                const radius = e.maxRadius * t;
                ctx.globalAlpha = (1 - t) * 0.5;
                ctx.fillStyle = e.color;
                ctx.beginPath();
                ctx.arc(e.x, e.y, radius, 0, Math.PI * 2);
                ctx.fill();
                break;
            }
            case 'glow': {
                const alpha = 1 - t;
                ctx.globalAlpha = alpha;
                const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.radius);
                grad.addColorStop(0, e.color);
                grad.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.fillStyle = grad;
                ctx.fillRect(e.x - e.radius, e.y - e.radius, e.radius * 2, e.radius * 2);
                break;
            }
            case 'line': {
                ctx.globalAlpha = 1 - t;
                ctx.strokeStyle = e.color;
                ctx.lineWidth = e.thickness;
                ctx.lineCap = 'round';
                ctx.shadowBlur = 10;
                ctx.shadowColor = e.color;
                ctx.beginPath();
                ctx.moveTo(e.x1, e.y1);
                ctx.lineTo(e.x2, e.y2);
                ctx.stroke();
                break;
            }
        }
        
        ctx.restore();
    }
}
