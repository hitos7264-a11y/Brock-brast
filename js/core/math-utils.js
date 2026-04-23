/**
 * Block Blast Ultimate - Math Utilities
 */

const BB_Math = {
    PI: Math.PI,
    TAU: Math.PI * 2,
    DEG2RAD: Math.PI / 180,
    RAD2DEG: 180 / Math.PI,
    
    clamp(v, min, max) {
        return v < min ? min : (v > max ? max : v);
    },
    
    lerp(a, b, t) {
        return a + (b - a) * t;
    },
    
    inverseLerp(a, b, v) {
        return (v - a) / (b - a);
    },
    
    remap(v, inMin, inMax, outMin, outMax) {
        return outMin + (outMax - outMin) * this.inverseLerp(inMin, inMax, v);
    },
    
    smoothstep(t) {
        return t * t * (3 - 2 * t);
    },
    
    smootherstep(t) {
        return t * t * t * (t * (6 * t - 15) + 10);
    },
    
    step(edge, x) {
        return x < edge ? 0 : 1;
    },
    
    saturate(v) {
        return this.clamp(v, 0, 1);
    },
    
    dist(x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        return Math.sqrt(dx * dx + dy * dy);
    },
    
    distSq(x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        return dx * dx + dy * dy;
    },
    
    angle(x1, y1, x2, y2) {
        return Math.atan2(y2 - y1, x2 - x1);
    },
    
    normalizeAngle(a) {
        a = a % this.TAU;
        if (a < 0) a += this.TAU;
        return a;
    },
    
    angleDiff(a, b) {
        let diff = (b - a) % this.TAU;
        if (diff < -Math.PI) diff += this.TAU;
        if (diff > Math.PI) diff -= this.TAU;
        return diff;
    },
    
    // Vector 2D
    vec: {
        add(a, b) { return { x: a.x + b.x, y: a.y + b.y }; },
        sub(a, b) { return { x: a.x - b.x, y: a.y - b.y }; },
        mul(v, s) { return { x: v.x * s, y: v.y * s }; },
        div(v, s) { return { x: v.x / s, y: v.y / s }; },
        dot(a, b) { return a.x * b.x + a.y * b.y; },
        cross(a, b) { return a.x * b.y - a.y * b.x; },
        length(v) { return Math.sqrt(v.x * v.x + v.y * v.y); },
        lengthSq(v) { return v.x * v.x + v.y * v.y; },
        normalize(v) {
            const l = this.length(v);
            return l > 0 ? { x: v.x / l, y: v.y / l } : { x: 0, y: 0 };
        },
        rotate(v, angle) {
            const c = Math.cos(angle);
            const s = Math.sin(angle);
            return { x: v.x * c - v.y * s, y: v.x * s + v.y * c };
        },
        reflect(v, normal) {
            const d = this.dot(v, normal);
            return { x: v.x - 2 * d * normal.x, y: v.y - 2 * d * normal.y };
        },
        lerp(a, b, t) {
            return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
        }
    },
    
    // AABB
    rectOverlap(a, b) {
        return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    },
    
    pointInRect(px, py, x, y, w, h) {
        return px >= x && px <= x + w && py >= y && py <= y + h;
    },
    
    pointInCircle(px, py, cx, cy, r) {
        return this.distSq(px, py, cx, cy) <= r * r;
    }
};
