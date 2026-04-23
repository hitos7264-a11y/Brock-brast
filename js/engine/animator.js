/**
 * Animator
 * アニメーション管理（ブロック落下、消去、移動）
 */

class Animator {
    constructor() {
        this.animations = [];
        this.enabled = BB_STATE.settings.animation !== false;
        this.speed = BB_STATE.settings.animSpeed || 1.0;
    }
    
    setEnabled(enabled) {
        this.enabled = enabled;
        if (!enabled) this.clear();
    }
    
    setSpeed(speed) {
        this.speed = speed;
    }
    
    animate(target, properties, options = {}) {
        if (!this.enabled && !options.force) {
            // Apply instantly
            Object.assign(target, properties);
            if (options.onComplete) options.onComplete();
            return null;
        }
        
        const anim = {
            target,
            props: {},
            duration: (options.duration || 300) / this.speed,
            elapsed: 0,
            easing: options.easing || BB_Utils.easeOutCubic,
            onComplete: options.onComplete || null,
            onUpdate: options.onUpdate || null,
            delay: options.delay || 0,
            dead: false
        };
        
        // Store start values
        for (const key in properties) {
            anim.props[key] = {
                from: target[key] || 0,
                to: properties[key]
            };
        }
        
        this.animations.push(anim);
        return anim;
    }
    
    update(dt) {
        for (let i = this.animations.length - 1; i >= 0; i--) {
            const anim = this.animations[i];
            
            if (anim.delay > 0) {
                anim.delay -= dt * 1000;
                continue;
            }
            
            anim.elapsed += dt * 1000;
            const t = BB_Utils.clamp(anim.elapsed / anim.duration, 0, 1);
            const eased = anim.easing(t);
            
            for (const key in anim.props) {
                const { from, to } = anim.props[key];
                anim.target[key] = from + (to - from) * eased;
            }
            
            if (anim.onUpdate) anim.onUpdate(t, anim.target);
            
            if (t >= 1) {
                if (anim.onComplete) anim.onComplete();
                anim.dead = true;
                this.animations.splice(i, 1);
            }
        }
    }
    
    clear() {
        this.animations = [];
    }
    
    // Specialized animations
    
    animateBlockDrop(cell, targetY, onComplete) {
        cell.animY = cell.animY || -100;
        return this.animate(cell, { animY: targetY }, {
            duration: 400,
            easing: BB_Utils.easeOutBounce,
            onComplete
        });
    }
    
    animateBlockClear(cell, onComplete) {
        cell.clearing = true;
        cell.opacity = 1;
        cell.scale = 1;
        return this.animate(cell, { opacity: 0, scale: 1.5 }, {
            duration: 300,
            easing: BB_Utils.easeOutCubic,
            onComplete
        });
    }
    
    animateLineClear(cells, onComplete) {
        let finished = 0;
        const total = cells.length;
        if (total === 0) {
            if (onComplete) onComplete();
            return;
        }
        cells.forEach((cell, i) => {
            this.animate(cell, { opacity: 0, scale: 1.8 }, {
                duration: 350,
                delay: i * 40,
                easing: BB_Utils.easeOutCubic,
                onComplete: () => {
                    finished++;
                    if (finished === total && onComplete) onComplete();
                }
            });
        });
    }
}
