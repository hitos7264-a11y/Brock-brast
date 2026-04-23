/**
 * Particle System
 * パーティクル管理
 */

class ParticleSystem {
    constructor(ctx) {
        this.ctx = ctx;
        this.world = new PhysicsWorld({ gravity: BB_CONSTANTS.PHYSICS.GRAVITY });
        this.particles = [];
        this.maxParticles = BB_CONSTANTS.PARTICLE.MAX_PARTICLES;
        this.enabled = true;
    }
    
    setEnabled(enabled) {
        this.enabled = enabled;
        if (!enabled) this.clear();
    }
    
    clear() {
        this.particles = [];
        this.world.clear();
    }
    
    // === Emit various particle effects ===
    
    emit(x, y, options = {}) {
        if (!this.enabled) return;
        
        const count = options.count || 1;
        for (let i = 0; i < count && this.particles.length < this.maxParticles; i++) {
            const angle = options.angle !== undefined ? options.angle : Math.random() * Math.PI * 2;
            const speed = options.speed !== undefined 
                ? (typeof options.speed === 'number' ? options.speed : BB_Utils.clamp(options.speed[0] + Math.random() * (options.speed[1] - options.speed[0]), 0, 2000))
                : 100 + Math.random() * 200;
            
            const particle = new PhysicsBody(x, y, {
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                radius: options.size || 4,
                color: options.color || '#ffffff',
                life: options.life || 1000,
                gravity: options.gravity !== false,
                restitution: options.restitution || 0.6,
                type: options.type || 'circle',
                alpha: 1,
                angularVel: (Math.random() - 0.5) * 10,
                data: { ...options.data }
            });
            
            this.particles.push(particle);
            this.world.add(particle);
        }
    }
    
    emitExplosion(x, y, colorId = 'yellow', count = 20) {
        if (!this.enabled) return;
        
        const color = BB_COLORS.getById(colorId) || BB_COLORS.palette[0];
        const colors = [color.base, color.light, '#ffffff', color.glow];
        
        for (let i = 0; i < count && this.particles.length < this.maxParticles; i++) {
            const angle = (i / count) * Math.PI * 2 + Math.random() * 0.3;
            const speed = 200 + Math.random() * 400;
            const life = 600 + Math.random() * 400;
            
            const p = new PhysicsBody(x, y, {
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                radius: 2 + Math.random() * 4,
                color: BB_Utils.pick(colors),
                life: life,
                gravity: true,
                restitution: 0.5,
                angularVel: (Math.random() - 0.5) * 20
            });
            
            this.particles.push(p);
            this.world.add(p);
        }
    }
    
    emitSparks(x, y, colorId = 'yellow', count = 8) {
        if (!this.enabled) return;
        
        const color = BB_COLORS.getById(colorId) || BB_COLORS.palette[0];
        
        for (let i = 0; i < count && this.particles.length < this.maxParticles; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 150 + Math.random() * 300;
            
            const p = new PhysicsBody(x, y, {
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 100,
                radius: 1 + Math.random() * 2,
                color: Math.random() > 0.5 ? color.base : '#ffffff',
                life: 400 + Math.random() * 300,
                gravity: true,
                restitution: 0.7,
                type: 'spark'
            });
            
            this.particles.push(p);
            this.world.add(p);
        }
    }
    
    emitConfetti(x, y, count = 30) {
        if (!this.enabled) return;
        
        const colors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#a855f7', '#ec4899'];
        
        for (let i = 0; i < count && this.particles.length < this.maxParticles; i++) {
            const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.7;
            const speed = 300 + Math.random() * 400;
            
            const p = new PhysicsBody(x, y, {
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                width: 6 + Math.random() * 4,
                height: 8 + Math.random() * 6,
                radius: 4,
                color: BB_Utils.pick(colors),
                life: 2000,
                gravity: true,
                restitution: 0.4,
                angularVel: (Math.random() - 0.5) * 30,
                type: 'rect'
            });
            
            this.particles.push(p);
            this.world.add(p);
        }
    }
    
    emitTrail(x, y, vx, vy, colorId = 'blue', count = 3) {
        if (!this.enabled) return;
        
        const color = BB_COLORS.getById(colorId) || BB_COLORS.palette[0];
        
        for (let i = 0; i < count && this.particles.length < this.maxParticles; i++) {
            const p = new PhysicsBody(x, y, {
                vx: vx * (0.3 + Math.random() * 0.3) + (Math.random() - 0.5) * 50,
                vy: vy * (0.3 + Math.random() * 0.3) + (Math.random() - 0.5) * 50,
                radius: 2 + Math.random() * 2,
                color: color.light,
                life: 300 + Math.random() * 200,
                gravity: false,
                restitution: 0
            });
            
            this.particles.push(p);
            this.world.add(p);
        }
    }
    
    update(dt) {
        this.world.update(dt);
        // Remove dead
        this.particles = this.particles.filter(p => !p.dead);
    }
    
    render() {
        if (!this.enabled) return;
        
        const ctx = this.ctx;
        ctx.save();
        
        for (const p of this.particles) {
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            
            if (p.type === 'rect') {
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.angle);
                ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
                ctx.restore();
            } else if (p.type === 'spark') {
                ctx.shadowBlur = 8;
                ctx.shadowColor = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fill();
                ctx.shadowBlur = 0;
            } else {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        
        ctx.restore();
    }
    
    getCount() {
        return this.particles.length;
    }
}
