/**
 * Block Blast Ultimate - Seedable Random
 * シード可能な乱数生成器
 */

class BB_Random {
    constructor(seed = Date.now()) {
        this.seed = seed;
        this.state = seed;
    }
    
    // Linear congruential generator
    next() {
        this.state = (this.state * 1664525 + 1013904223) % 4294967296;
        return this.state / 4294967296;
    }
    
    range(min, max) {
        return min + this.next() * (max - min);
    }
    
    int(min, max) {
        return Math.floor(this.range(min, max + 1));
    }
    
    pick(array) {
        return array[Math.floor(this.next() * array.length)];
    }
    
    pickWeighted(items) {
        const total = items.reduce((sum, i) => sum + i.weight, 0);
        let r = this.next() * total;
        for (const item of items) {
            r -= item.weight;
            if (r <= 0) return item.value;
        }
        return items[0].value;
    }
    
    bool(probability = 0.5) {
        return this.next() < probability;
    }
    
    shuffle(array) {
        const arr = array.slice();
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(this.next() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }
    
    reset(seed = this.seed) {
        this.state = seed;
    }
    
    // Gaussian
    gaussian(mean = 0, std = 1) {
        if (this._gaussCache !== undefined) {
            const val = this._gaussCache;
            this._gaussCache = undefined;
            return mean + val * std;
        }
        let u = 0, v = 0;
        while (u === 0) u = this.next();
        while (v === 0) v = this.next();
        const mag = Math.sqrt(-2 * Math.log(u));
        const z0 = mag * Math.cos(2 * Math.PI * v);
        const z1 = mag * Math.sin(2 * Math.PI * v);
        this._gaussCache = z1;
        return mean + z0 * std;
    }
}

// Provide BB.Random alias + aliased method names expected by game modules.
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});
    // Proxy adds nextFloat / nextInt method names required by newer modules.
    BB_Random.prototype.nextFloat = BB_Random.prototype.next;
    BB_Random.prototype.nextInt = function (min, max) {
        // behave like Math.floor(min + rand() * (max - min)); end-exclusive
        return Math.floor(min + this.next() * (max - min));
    };
    BB.Random = BB_Random;
    global.BB_Random = BB_Random;
})(typeof window !== 'undefined' ? window : this);

// Global instance
const BB_Rng = new BB_Random();
