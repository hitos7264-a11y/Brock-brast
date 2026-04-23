/**
 * Block Blast Ultimate - Event Bus
 * ゲーム全体のイベントハンドリング
 */

const BB_Events = {
    listeners: new Map(),
    oneTimeListeners: new Map(),
    debug: false,
    
    on(event, callback, context = null) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
        }
        this.listeners.get(event).push({ callback, context });
        return () => this.off(event, callback);
    },
    
    once(event, callback, context = null) {
        const wrapper = (...args) => {
            callback.call(context, ...args);
            this.off(event, wrapper);
        };
        return this.on(event, wrapper, context);
    },
    
    off(event, callback) {
        if (!this.listeners.has(event)) return;
        const arr = this.listeners.get(event);
        const idx = arr.findIndex(l => l.callback === callback);
        if (idx !== -1) {
            arr.splice(idx, 1);
        }
        if (arr.length === 0) {
            this.listeners.delete(event);
        }
    },
    
    emit(event, ...args) {
        if (this.debug) {
            console.log(`[Event] ${event}`, args);
        }
        if (!this.listeners.has(event)) return;
        const arr = this.listeners.get(event).slice();
        arr.forEach(({ callback, context }) => {
            try {
                callback.call(context, ...args);
            } catch (e) {
                console.error(`Error in event handler for "${event}":`, e);
            }
        });
    },
    
    clear(event) {
        if (event) {
            this.listeners.delete(event);
        } else {
            this.listeners.clear();
        }
    },
    
    count(event) {
        return this.listeners.has(event) ? this.listeners.get(event).length : 0;
    }
};
