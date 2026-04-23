/* =========================================================================
 * Block Blast Mobile Ultimate — Gesture Manager
 * -------------------------------------------------------------------------
 * アプリ全体レベルで動作するジェスチャーマネージャ。
 *  - 3本指タップ: 隠しデバッグパネルの表示切替
 *  - 下方向スワイプ (画面上端から): 通知パネル呼び出し（擬似）
 *  - 右からのスワイプ: ポーズメニュー呼び出し
 *  - 画面振動 (DeviceMotion): シェイクで「ボードシャッフル」発動
 * ========================================================================= */
(function (global) {
    'use strict';

    const BB = global.BB || (global.BB = {});

    class GestureManager {
        constructor(opts) {
            this.listeners = [];
            this.shakeThreshold = 18;
            this.lastShakeTime = 0;
            this.enabled = true;
            this._onMotion = this._onMotion.bind(this);
            this._threeFingerTimer = null;

            this._bindShake();
            this._bindGlobalPointer();
        }

        setEnabled(v) { this.enabled = !!v; }

        on(event, fn) { this.listeners.push({ event, fn }); }

        _emit(event, payload) {
            for (const l of this.listeners) {
                if (l.event === event) { try { l.fn(payload); } catch (e) { console.error(e); } }
            }
        }

        _bindShake() {
            if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;
            window.addEventListener('devicemotion', this._onMotion, { passive: true });
        }

        _onMotion(e) {
            if (!this.enabled) return;
            const acc = e.accelerationIncludingGravity || e.acceleration;
            if (!acc) return;
            const total = Math.sqrt((acc.x || 0) ** 2 + (acc.y || 0) ** 2 + (acc.z || 0) ** 2);
            const now = performance.now();
            if (total > this.shakeThreshold && (now - this.lastShakeTime) > 1200) {
                this.lastShakeTime = now;
                this._emit('shake', { magnitude: total });
            }
        }

        _bindGlobalPointer() {
            // 3本指タップの大まかな検出
            let count = 0;
            window.addEventListener('pointerdown', (e) => {
                count++;
                clearTimeout(this._threeFingerTimer);
                this._threeFingerTimer = setTimeout(() => { count = 0; }, 300);
                if (count >= 3) {
                    count = 0;
                    this._emit('threefinger', {});
                }
            });
        }
    }

    BB.GestureManager = GestureManager;
})(window);
