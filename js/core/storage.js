/**
 * Block Blast Ultimate - Storage Layer
 * LocalStorage のラッパー（容量管理・エラー対策付き）
 */

const BB_Storage = {
    prefix: 'bb_',
    available: false,
    
    init() {
        try {
            const test = '__test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            this.available = true;
        } catch (e) {
            console.warn('LocalStorage not available:', e);
            this.available = false;
        }
        return this.available;
    },
    
    set(key, value) {
        if (!this.available) return false;
        try {
            const fullKey = key.startsWith(this.prefix) ? key : this.prefix + key;
            const str = typeof value === 'string' ? value : JSON.stringify(value);
            localStorage.setItem(fullKey, str);
            return true;
        } catch (e) {
            if (e.name === 'QuotaExceededError') {
                this.clearOldData();
                try {
                    const fullKey = key.startsWith(this.prefix) ? key : this.prefix + key;
                    const str = typeof value === 'string' ? value : JSON.stringify(value);
                    localStorage.setItem(fullKey, str);
                    return true;
                } catch (e2) {
                    console.error('Storage quota exceeded');
                }
            }
            return false;
        }
    },
    
    get(key, defaultValue = null) {
        if (!this.available) return defaultValue;
        try {
            const fullKey = key.startsWith(this.prefix) ? key : this.prefix + key;
            const val = localStorage.getItem(fullKey);
            if (val === null) return defaultValue;
            try {
                return JSON.parse(val);
            } catch {
                return val;
            }
        } catch (e) {
            return defaultValue;
        }
    },
    
    remove(key) {
        if (!this.available) return false;
        try {
            const fullKey = key.startsWith(this.prefix) ? key : this.prefix + key;
            localStorage.removeItem(fullKey);
            return true;
        } catch (e) {
            return false;
        }
    },
    
    clearAll() {
        if (!this.available) return;
        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith(this.prefix)) {
                keys.push(key);
            }
        }
        keys.forEach(k => localStorage.removeItem(k));
    },
    
    clearOldData() {
        // Non-critical data cleanup
        const cleanup = ['bb_temp_', 'bb_cache_', 'bb_log_'];
        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && cleanup.some(p => key.startsWith(p))) {
                keys.push(key);
            }
        }
        keys.forEach(k => localStorage.removeItem(k));
    },
    
    getAllKeys() {
        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith(this.prefix)) {
                keys.push(key.substring(this.prefix.length));
            }
        }
        return keys;
    },
    
    getUsage() {
        let total = 0;
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith(this.prefix)) {
                total += (localStorage.getItem(key) || '').length;
            }
        }
        return total;
    }
};
