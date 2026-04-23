/**
 * SUPER Animator
 * 究極のアニメーションエフェクト
 */

class SuperAnimator {
    constructor(canvas) {
        this.canvas = canvas;
        this.mgr = new CanvasManager(canvas, { alpha: true });
        this.effects = [];
        this.enabled = BB_STATE.settings.superAnimation || false;
        this.lastTime = performance.now();
        this.running = false;
    }
    
    setEnabled(enabled) {
        this.enabled = enabled;
        if (enabled) {
            this.canvas.classList.add('active');
            this.mgr.autoResize();
            if (!this.running) {
                this.running = true;
                this.loop();
            }
        } else {
            this.canvas.classList.remove('active');
            this.running = false;
            this.clear();
        }
    }
    
    resize() {
        this.mgr.autoResize();
    }
    
    clear() {
        this.effects = [];
        if (this.mgr) this.mgr.clear();
    }
    
    // === Effects ===
    
    triggerSuperCombo(combo) {
        if (!this.enabled) return;
        const w = this.mgr.cssWidth;
        const h = this.mgr.cssHeight;
        
        // Main text
        this.addEffect({
            type: 'super_text',
            text: `${combo} COMBO!`,
            subText: this.getComboRank(combo),
            x: w / 2,
            y: h / 2,
            duration: 2,
            life: 0
        });
        
        // Shockwaves
        for (let i = 0; i < 3; i++) {
            this.addEffect({
                type: 'shockwave',
                x: w / 2, y: h / 2,
                radius: 20,
                maxRadius: Math.max(w, h) * 1.5,
                color: i === 0 ? '#fbbf24' : (i === 1 ? '#ec4899' : '#6366f1'),
                thickness: 6,
                duration: 1.2,
                delay: i * 0.15,
                life: 0
            });
        }
        
        // Screen flash
        this.addEffect({
            type: 'flash',
            color: '#ffffff',
            maxAlpha: 0.6,
            duration: 0.4,
            life: 0
        });
        
        // Rays
        const rayCount = 24;
        for (let i = 0; i < rayCount; i++) {
            const angle = (i / rayCount) * Math.PI * 2;
            this.addEffect({
                type: 'ray',
                x: w / 2, y: h / 2,
                angle: angle,
                length: 0,
                maxLength: Math.max(w, h),
                color: i % 2 === 0 ? '#fbbf24' : '#ec4899',
                duration: 1.0,
                life: 0
            });
        }
        
        // Stars burst
        for (let i = 0; i < 40; i++) {
            const a = Math.random() * Math.PI * 2;
            const speed = 300 + Math.random() * 400;
            this.addEffect({
                type: 'star',
                x: w / 2, y: h / 2,
                vx: Math.cos(a) * speed,
                vy: Math.sin(a) * speed,
                size: 8 + Math.random() * 12,
                angle: 0,
                spin: (Math.random() - 0.5) * 10,
                color: BB_Utils.pick(['#fbbf24', '#ec4899', '#6366f1', '#22c55e']),
                duration: 2.0,
                life: 0
            });
        }
    }
    
    triggerLevelUp() {
        if (!this.enabled) return;
        const w = this.mgr.cssWidth;
        const h = this.mgr.cssHeight;
        
        this.addEffect({
            type: 'portal',
            x: w / 2, y: h / 2,
            maxRadius: Math.min(w, h) * 0.4,
            color: '#f59e0b',
            duration: 2.0,
            life: 0
        });
        
        this.addEffect({
            type: 'super_text',
            text: 'LEVEL UP!',
            subText: '',
            x: w / 2, y: h / 2,
            color: '#fbbf24',
            duration: 2.5,
            life: 0
        });
    }
    
    triggerPerfect() {
        if (!this.enabled) return;
        const w = this.mgr.cssWidth;
        const h = this.mgr.cssHeight;
        
        this.addEffect({
            type: 'rainbow_flash',
            duration: 1.0,
            life: 0
        });
        
        this.addEffect({
            type: 'super_text',
            text: 'PERFECT!',
            subText: 'CLEAR BOARD',
            x: w / 2, y: h / 2,
            color: '#fbbf24',
            duration: 2.5,
            life: 0
        });
    }
    
    getComboRank(combo) {
        if (combo >= 20) return 'GODLIKE';
        if (combo >= 15) return 'LEGENDARY';
        if (combo >= 10) return 'UNSTOPPABLE';
        if (combo >= 7) return 'INCREDIBLE';
        if (combo >= 5) return 'AMAZING';
        if (combo >= 3) return 'GREAT';
        return 'NICE';
    }
    
    addEffect(effect) {
        this.effects.push(effect);
    }
    
    update(dt) {
        for (let i = this.effects.length - 1; i >= 0; i--) {
            const e = this.effects[i];
            if (e.delay && e.delay > 0) {
                e.delay -= dt;
                continue;
            }
            e.life += dt;
            
            if (e.type === 'star') {
                e.x += e.vx * dt;
                e.y += e.vy * dt;
                e.vy += 300 * dt; // gravity
                e.angle += e.spin * dt;
            }
            
            if (e.life > e.duration) {
                this.effects.splice(i, 1);
            }
        }
    }
    
    render() {
        if (!this.enabled) return;
        
        this.mgr.clear();
        const ctx = this.mgr.ctx;
        
        for (const e of this.effects) {
            if (e.delay && e.delay > 0) continue;
            this.renderEffect(e, ctx);
        }
    }
    
    renderEffect(e, ctx) {
        ctx.save();
        const t = BB_Utils.clamp(e.life / e.duration, 0, 1);
        
        switch (e.type) {
            case 'flash': {
                const alpha = e.maxAlpha * (t < 0.3 ? t / 0.3 : 1 - ((t - 0.3) / 0.7));
                ctx.fillStyle = e.color;
                ctx.globalAlpha = alpha;
                ctx.fillRect(0, 0, this.mgr.cssWidth, this.mgr.cssHeight);
                break;
            }
            
            case 'rainbow_flash': {
                const alpha = (1 - t) * 0.6;
                ctx.globalAlpha = alpha;
                const grad = ctx.createLinearGradient(0, 0, this.mgr.cssWidth, this.mgr.cssHeight);
                grad.addColorStop(0, '#ef4444');
                grad.addColorStop(0.2, '#f97316');
                grad.addColorStop(0.4, '#eab308');
                grad.addColorStop(0.6, '#22c55e');
                grad.addColorStop(0.8, '#3b82f6');
                grad.addColorStop(1, '#a855f7');
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, this.mgr.cssWidth, this.mgr.cssHeight);
                break;
            }
            
            case 'shockwave': {
                const radius = e.radius + (e.maxRadius - e.radius) * BB_Utils.easeOutCubic(t);
                const alpha = 1 - t;
                ctx.globalAlpha = alpha;
                ctx.strokeStyle = e.color;
                ctx.lineWidth = e.thickness * (1 - t * 0.5);
                ctx.shadowBlur = 30;
                ctx.shadowColor = e.color;
                ctx.beginPath();
                ctx.arc(e.x, e.y, radius, 0, Math.PI * 2);
                ctx.stroke();
                break;
            }
            
            case 'ray': {
                const length = e.maxLength * BB_Utils.easeOutCubic(t);
                const alpha = (1 - t) * 0.8;
                ctx.globalAlpha = alpha;
                ctx.strokeStyle = e.color;
                ctx.lineWidth = 4;
                ctx.shadowBlur = 15;
                ctx.shadowColor = e.color;
                ctx.beginPath();
                ctx.moveTo(e.x, e.y);
                ctx.lineTo(e.x + Math.cos(e.angle) * length, e.y + Math.sin(e.angle) * length);
                ctx.stroke();
                break;
            }
            
            case 'star': {
                const alpha = 1 - t;
                ctx.globalAlpha = alpha;
                ctx.translate(e.x, e.y);
                ctx.rotate(e.angle);
                ctx.fillStyle = e.color;
                ctx.shadowBlur = 15;
                ctx.shadowColor = e.color;
                this.drawStar(ctx, 0, 0, 5, e.size, e.size * 0.4);
                break;
            }
            
            case 'super_text': {
                let scale, alpha;
                if (t < 0.2) {
                    scale = BB_Utils.easeOutElastic(t / 0.2);
                    alpha = t / 0.2;
                } else if (t < 0.8) {
                    scale = 1;
                    alpha = 1;
                } else {
                    const out = (t - 0.8) / 0.2;
                    scale = 1 + out * 0.5;
                    alpha = 1 - out;
                }
                
                ctx.globalAlpha = alpha;
                ctx.translate(e.x, e.y);
                ctx.scale(scale, scale);
                
                // Main text
                ctx.font = 'bold 72px Orbitron, sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                
                const grad = ctx.createLinearGradient(0, -40, 0, 40);
                grad.addColorStop(0, '#fbbf24');
                grad.addColorStop(0.5, '#ec4899');
                grad.addColorStop(1, '#6366f1');
                ctx.fillStyle = grad;
                ctx.shadowBlur = 30;
                ctx.shadowColor = e.color || '#fbbf24';
                ctx.fillText(e.text, 0, 0);
                
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 2;
                ctx.shadowBlur = 0;
                ctx.strokeText(e.text, 0, 0);
                
                // Sub text
                if (e.subText) {
                    ctx.font = 'bold 24px Orbitron, sans-serif';
                    ctx.fillStyle = '#ffffff';
                    ctx.shadowBlur = 20;
                    ctx.shadowColor = '#f59e0b';
                    ctx.fillText(e.subText, 0, 50);
                }
                break;
            }
            
            case 'portal': {
                const radius = e.maxRadius * Math.sin(t * Math.PI);
                ctx.translate(e.x, e.y);
                ctx.rotate(t * Math.PI * 4);
                
                const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
                grad.addColorStop(0, BB_Utils.rgba(e.color, 0.9));
                grad.addColorStop(0.5, BB_Utils.rgba(e.color, 0.5));
                grad.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(0, 0, radius, 0, Math.PI * 2);
                ctx.fill();
                break;
            }
        }
        
        ctx.restore();
    }
    
    drawStar(ctx, cx, cy, spikes, outerR, innerR) {
        let rot = Math.PI / 2 * 3;
        let x = cx, y = cy;
        const step = Math.PI / spikes;
        
        ctx.beginPath();
        ctx.moveTo(cx, cy - outerR);
        for (let i = 0; i < spikes; i++) {
            x = cx + Math.cos(rot) * outerR;
            y = cy + Math.sin(rot) * outerR;
            ctx.lineTo(x, y);
            rot += step;
            x = cx + Math.cos(rot) * innerR;
            y = cy + Math.sin(rot) * innerR;
            ctx.lineTo(x, y);
            rot += step;
        }
        ctx.lineTo(cx, cy - outerR);
        ctx.closePath();
        ctx.fill();
    }
    
    loop() {
        if (!this.running) return;
        
        const now = performance.now();
        const dt = Math.min((now - this.lastTime) / 1000, 0.033);
        this.lastTime = now;
        
        this.update(dt);
        this.render();
        
        requestAnimationFrame(() => this.loop());
    }
}
