/* =========================================================================
 * Game Loop — requestAnimationFrame ベースのメインループ
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class GameLoop {
        constructor() {
            this.running = false;
            this.lastTime = 0;
            this.updateFns = [];
            this.renderFns = [];
            this.fps = 0;
            this._fpsSamples = [];
            this._frame = this._frame.bind(this);
        }

        addUpdate(fn) { this.updateFns.push(fn); }
        addRender(fn) { this.renderFns.push(fn); }

        start() {
            if (this.running) return;
            this.running = true;
            this.lastTime = performance.now();
            requestAnimationFrame(this._frame);
        }

        stop() { this.running = false; }

        _frame(now) {
            if (!this.running) return;
            const dt = Math.min(0.1, (now - this.lastTime) / 1000);
            this.lastTime = now;
            this._fpsSamples.push(1 / Math.max(0.001, dt));
            if (this._fpsSamples.length > 30) this._fpsSamples.shift();
            this.fps = this._fpsSamples.reduce((a, b) => a + b, 0) / this._fpsSamples.length;

            for (const f of this.updateFns) {
                try { f(dt, now); } catch (e) { console.error(e); }
            }
            for (const f of this.renderFns) {
                try { f(dt, now); } catch (e) { console.error(e); }
            }
            requestAnimationFrame(this._frame);
        }
    }

    BB.GameLoop = GameLoop;
})(window);
