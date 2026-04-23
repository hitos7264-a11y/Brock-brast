/**
 * Block Blast Ultimate - Utilities
 * 汎用ユーティリティ関数
 */

const BB_Utils = {
    // DOM
    $(selector, parent = document) {
        return parent.querySelector(selector);
    },
    
    $$(selector, parent = document) {
        return Array.from(parent.querySelectorAll(selector));
    },
    
    create(tag, options = {}) {
        const el = document.createElement(tag);
        if (options.className) el.className = options.className;
        if (options.id) el.id = options.id;
        if (options.text) el.textContent = options.text;
        if (options.html) el.innerHTML = options.html;
        if (options.attrs) {
            Object.entries(options.attrs).forEach(([k, v]) => el.setAttribute(k, v));
        }
        if (options.style) Object.assign(el.style, options.style);
        if (options.events) {
            Object.entries(options.events).forEach(([k, v]) => el.addEventListener(k, v));
        }
        if (options.parent) options.parent.appendChild(el);
        if (options.children) {
            options.children.forEach(c => el.appendChild(c));
        }
        return el;
    },
    
    // Number formatting
    formatNumber(num) {
        if (num === null || num === undefined) return '0';
        if (num < 1000) return Math.floor(num).toString();
        if (num < 10000) return (num / 1000).toFixed(1) + 'K';
        if (num < 1000000) return Math.floor(num / 1000) + 'K';
        if (num < 10000000) return (num / 1000000).toFixed(1) + 'M';
        if (num < 1000000000) return Math.floor(num / 1000000) + 'M';
        return (num / 1000000000).toFixed(1) + 'B';
    },
    
    formatTime(ms) {
        const s = Math.floor(ms / 1000);
        const m = Math.floor(s / 60);
        const h = Math.floor(m / 60);
        if (h > 0) return `${h}:${String(m % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
        return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    },
    
    formatDuration(ms) {
        const s = Math.floor(ms / 1000);
        if (s < 60) return `${s}秒`;
        const m = Math.floor(s / 60);
        if (m < 60) return `${m}分`;
        const h = Math.floor(m / 60);
        if (h < 24) return `${h}時間`;
        return `${Math.floor(h / 24)}日`;
    },
    
    // Clamp
    clamp(val, min, max) {
        return Math.max(min, Math.min(max, val));
    },
    
    lerp(a, b, t) {
        return a + (b - a) * t;
    },
    
    smoothstep(t) {
        return t * t * (3 - 2 * t);
    },
    
    easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    },
    
    easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    },
    
    easeOutElastic(t) {
        const c4 = (2 * Math.PI) / 3;
        return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
    },
    
    easeOutBounce(t) {
        const n1 = 7.5625;
        const d1 = 2.75;
        if (t < 1 / d1) return n1 * t * t;
        if (t < 2 / d1) return n1 * (t -= 1.5 / d1) * t + 0.75;
        if (t < 2.5 / d1) return n1 * (t -= 2.25 / d1) * t + 0.9375;
        return n1 * (t -= 2.625 / d1) * t + 0.984375;
    },
    
    // Color utils
    hexToRgb(hex) {
        hex = hex.replace('#', '');
        if (hex.length === 3) {
            hex = hex.split('').map(c => c + c).join('');
        }
        return {
            r: parseInt(hex.substring(0, 2), 16),
            g: parseInt(hex.substring(2, 4), 16),
            b: parseInt(hex.substring(4, 6), 16)
        };
    },
    
    rgbToHex(r, g, b) {
        const toHex = (n) => Math.round(n).toString(16).padStart(2, '0');
        return '#' + toHex(r) + toHex(g) + toHex(b);
    },
    
    rgba(hex, alpha = 1) {
        const { r, g, b } = this.hexToRgb(hex);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    },
    
    shadeColor(hex, percent) {
        let { r, g, b } = this.hexToRgb(hex);
        r = Math.round(this.clamp(r + (r * percent / 100), 0, 255));
        g = Math.round(this.clamp(g + (g * percent / 100), 0, 255));
        b = Math.round(this.clamp(b + (b * percent / 100), 0, 255));
        return this.rgbToHex(r, g, b);
    },
    
    mixColors(color1, color2, ratio) {
        const c1 = this.hexToRgb(color1);
        const c2 = this.hexToRgb(color2);
        return this.rgbToHex(
            c1.r * (1 - ratio) + c2.r * ratio,
            c1.g * (1 - ratio) + c2.g * ratio,
            c1.b * (1 - ratio) + c2.b * ratio
        );
    },
    
    // Debounce/Throttle
    debounce(func, wait) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    },
    
    throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },
    
    // Device
    isMobile() {
        return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    },
    
    isIOS() {
        return /iPad|iPhone|iPod/.test(navigator.userAgent);
    },
    
    getDPR() {
        return Math.min(window.devicePixelRatio || 1, BB_CONSTANTS.CANVAS.MAX_DPR);
    },
    
    // Vibration
    vibrate(pattern = 20) {
        if (BB_STATE.settings.vibration && navigator.vibrate) {
            try {
                navigator.vibrate(pattern);
            } catch (e) {}
        }
    },
    
    // Sleep
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },
    
    // Clone
    deepClone(obj) {
        if (obj === null || typeof obj !== 'object') return obj;
        if (obj instanceof Date) return new Date(obj);
        if (obj instanceof Array) return obj.map(item => this.deepClone(item));
        const cloned = {};
        Object.keys(obj).forEach(key => {
            cloned[key] = this.deepClone(obj[key]);
        });
        return cloned;
    },
    
    // UUID
    uuid() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    },
    
    // Array shuffle
    shuffle(array) {
        const arr = array.slice();
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    },
    
    // Pick random
    pick(array) {
        return array[Math.floor(Math.random() * array.length)];
    },
    
    pickWeighted(items) {
        // items: [{value, weight}, ...]
        const total = items.reduce((sum, i) => sum + i.weight, 0);
        let r = Math.random() * total;
        for (const item of items) {
            r -= item.weight;
            if (r <= 0) return item.value;
        }
        return items[0].value;
    },
    
    // Vector
    vec2(x = 0, y = 0) {
        return { x, y };
    },
    
    distance(a, b) {
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        return Math.sqrt(dx * dx + dy * dy);
    },
    
    angle(a, b) {
        return Math.atan2(b.y - a.y, b.x - a.x);
    }
};
