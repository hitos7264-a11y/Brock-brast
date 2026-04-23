/**
 * Physics Engine
 * シンプルな物理演算（ブロック落下・衝突・パーティクル）
 */

class PhysicsBody {
    constructor(x, y, options = {}) {
        this.x = x;
        this.y = y;
        this.prevX = x;
        this.prevY = y;
        this.vx = options.vx || 0;
        this.vy = options.vy || 0;
        this.ax = 0;
        this.ay = 0;
        this.mass = options.mass || 1;
        this.radius = options.radius || 5;
        this.width = options.width || this.radius * 2;
        this.height = options.height || this.radius * 2;
        this.angle = options.angle || 0;
        this.angularVel = options.angularVel || 0;
        this.restitution = options.restitution ?? BB_CONSTANTS.PHYSICS.BOUNCE;
        this.friction = options.friction ?? BB_CONSTANTS.PHYSICS.FRICTION;
        this.fixed = options.fixed || false;
        this.gravity = options.gravity ?? true;
        this.life = options.life || 1000;
        this.maxLife = this.life;
        this.color = options.color || '#ffffff';
        this.alpha = options.alpha ?? 1;
        this.scale = options.scale ?? 1;
        this.dead = false;
        this.bouncedCount = 0;
        this.type = options.type || 'circle';
        this.onUpdate = options.onUpdate || null;
        this.onCollide = options.onCollide || null;
        this.data = options.data || {};
    }
    
    applyForce(fx, fy) {
        this.ax += fx / this.mass;
        this.ay += fy / this.mass;
    }
    
    update(dt, world) {
        if (this.fixed) return;
        
        // Gravity
        if (this.gravity) {
            this.ay += world.gravity;
        }
        
        // Integrate
        this.vx += this.ax * dt;
        this.vy += this.ay * dt;
        
        // Air resistance
        this.vx *= (1 - BB_CONSTANTS.PHYSICS.AIR_RESISTANCE);
        this.vy *= (1 - BB_CONSTANTS.PHYSICS.AIR_RESISTANCE);
        
        // Clamp velocity
        const maxV = BB_CONSTANTS.PHYSICS.MAX_VELOCITY;
        if (this.vx > maxV) this.vx = maxV;
        if (this.vx < -maxV) this.vx = -maxV;
        if (this.vy > maxV) this.vy = maxV;
        if (this.vy < -maxV) this.vy = -maxV;
        
        this.prevX = this.x;
        this.prevY = this.y;
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        
        this.angle += this.angularVel * dt;
        
        // Reset acceleration
        this.ax = 0;
        this.ay = 0;
        
        // Life
        this.life -= dt * 1000;
        if (this.life <= 0) {
            this.dead = true;
        } else {
            this.alpha = Math.max(0, this.life / this.maxLife);
        }
        
        // Bounds check
        if (world.bounds) {
            this.checkBounds(world.bounds);
        }
        
        if (this.onUpdate) {
            this.onUpdate(this, dt, world);
        }
    }
    
    checkBounds(bounds) {
        const r = this.radius;
        if (this.x - r < bounds.x) {
            this.x = bounds.x + r;
            this.vx = -this.vx * this.restitution;
            this.bouncedCount++;
        } else if (this.x + r > bounds.x + bounds.w) {
            this.x = bounds.x + bounds.w - r;
            this.vx = -this.vx * this.restitution;
            this.bouncedCount++;
        }
        if (this.y - r < bounds.y) {
            this.y = bounds.y + r;
            this.vy = -this.vy * this.restitution;
            this.bouncedCount++;
        } else if (this.y + r > bounds.y + bounds.h) {
            this.y = bounds.y + bounds.h - r;
            this.vy = -this.vy * this.restitution;
            this.vx *= (1 - this.friction);
            this.bouncedCount++;
        }
    }
    
    collidesWith(other) {
        if (this.type === 'circle' && other.type === 'circle') {
            const dx = other.x - this.x;
            const dy = other.y - this.y;
            const distSq = dx * dx + dy * dy;
            const rSum = this.radius + other.radius;
            return distSq < rSum * rSum;
        }
        // AABB
        return !(this.x + this.width / 2 < other.x - other.width / 2 ||
                 this.x - this.width / 2 > other.x + other.width / 2 ||
                 this.y + this.height / 2 < other.y - other.height / 2 ||
                 this.y - this.height / 2 > other.y + other.height / 2);
    }
}

class PhysicsWorld {
    constructor(options = {}) {
        this.bodies = [];
        this.gravity = options.gravity ?? BB_CONSTANTS.PHYSICS.GRAVITY;
        this.bounds = options.bounds || null;
        this.time = 0;
    }
    
    add(body) {
        this.bodies.push(body);
        return body;
    }
    
    remove(body) {
        const idx = this.bodies.indexOf(body);
        if (idx !== -1) this.bodies.splice(idx, 1);
    }
    
    clear() {
        this.bodies = [];
    }
    
    update(dt) {
        dt = Math.min(dt, 1/30); // Clamp to avoid tunneling
        this.time += dt;
        
        // Update all bodies
        for (let i = this.bodies.length - 1; i >= 0; i--) {
            const body = this.bodies[i];
            body.update(dt, this);
            if (body.dead) {
                this.bodies.splice(i, 1);
            }
        }
    }
    
    setGravity(g) {
        this.gravity = g * BB_CONSTANTS.PHYSICS.GRAVITY;
    }
    
    getBodyCount() {
        return this.bodies.length;
    }
}
