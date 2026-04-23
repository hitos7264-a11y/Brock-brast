/* =========================================================================
 * Block Blast Mobile Ultimate — Touch Input Manager
 * -------------------------------------------------------------------------
 * モバイル特化のタッチ入力マネージャ。
 *  - pointerdown / pointermove / pointerup を統合処理し、
 *    タップ / ロングタップ / ドラッグ / フリック / ピンチ を検出する。
 *  - マルチタッチ数も追跡。
 *  - リスナー登録は addListener(event, fn) で行い、
 *    event = 'tap' | 'longpress' | 'dragstart' | 'dragmove' | 'dragend' |
 *            'flick' | 'pinchstart' | 'pinch' | 'pinchend' | 'cancel'
 * ========================================================================= */
(function (global) {
    'use strict';

    const BB = global.BB || (global.BB = {});

    const LONG_PRESS_MS = 450;
    const DRAG_THRESHOLD_PX = 8;
    const FLICK_SPEED_THRESHOLD = 0.9;

    class TouchInput {
        constructor(el) {
            this.el = el;
            this.listeners = [];
            this.pointers = new Map();
            this.dragging = false;
            this.dragPointerId = -1;
            this.dragStart = null;
            this.dragHistory = [];
            this.longPressTimer = null;
            this.pinchInitialDist = 0;
            this.pinchActive = false;

            this._onDown = this._onDown.bind(this);
            this._onMove = this._onMove.bind(this);
            this._onUp = this._onUp.bind(this);
            this._onCancel = this._onCancel.bind(this);
            this.enabled = true;

            this.attach();
        }

        attach() {
            const el = this.el;
            el.addEventListener('pointerdown', this._onDown, { passive: false });
            el.addEventListener('pointermove', this._onMove, { passive: false });
            el.addEventListener('pointerup', this._onUp, { passive: false });
            el.addEventListener('pointercancel', this._onCancel, { passive: false });
            el.addEventListener('pointerleave', this._onCancel, { passive: false });
            el.style.touchAction = 'none';
        }

        detach() {
            const el = this.el;
            el.removeEventListener('pointerdown', this._onDown);
            el.removeEventListener('pointermove', this._onMove);
            el.removeEventListener('pointerup', this._onUp);
            el.removeEventListener('pointercancel', this._onCancel);
            el.removeEventListener('pointerleave', this._onCancel);
        }

        setEnabled(v) {
            this.enabled = !!v;
        }

        addListener(event, fn) {
            this.listeners.push({ event, fn });
        }

        removeListener(event, fn) {
            this.listeners = this.listeners.filter(l => !(l.event === event && l.fn === fn));
        }

        _emit(event, payload) {
            for (const l of this.listeners) {
                if (l.event === event) {
                    try { l.fn(payload); } catch (e) { console.error('TouchInput listener error', e); }
                }
            }
        }

        _pos(e) {
            const rect = this.el.getBoundingClientRect();
            return { x: e.clientX - rect.left, y: e.clientY - rect.top };
        }

        _onDown(e) {
            if (!this.enabled) return;
            e.preventDefault();
            const pos = this._pos(e);
            this.pointers.set(e.pointerId, { x: pos.x, y: pos.y, startX: pos.x, startY: pos.y, startTime: performance.now() });
            this.el.setPointerCapture && this.el.setPointerCapture(e.pointerId);

            // 2指ピンチ開始
            if (this.pointers.size === 2) {
                const arr = Array.from(this.pointers.values());
                const dx = arr[0].x - arr[1].x;
                const dy = arr[0].y - arr[1].y;
                this.pinchInitialDist = Math.sqrt(dx * dx + dy * dy);
                this.pinchActive = true;
                this._emit('pinchstart', { distance: this.pinchInitialDist });
                return;
            }

            // ロングプレス判定タイマー
            clearTimeout(this.longPressTimer);
            this.longPressTimer = setTimeout(() => {
                const p = this.pointers.get(e.pointerId);
                if (!p) return;
                const moved = Math.hypot(p.x - p.startX, p.y - p.startY);
                if (moved < DRAG_THRESHOLD_PX && !this.dragging) {
                    this._emit('longpress', { x: p.x, y: p.y, pointerId: e.pointerId });
                }
            }, LONG_PRESS_MS);

            this._emit('down', { x: pos.x, y: pos.y, pointerId: e.pointerId });
        }

        _onMove(e) {
            if (!this.enabled) return;
            const p = this.pointers.get(e.pointerId);
            if (!p) return;
            e.preventDefault();
            const pos = this._pos(e);
            p.x = pos.x;
            p.y = pos.y;

            // ピンチ中
            if (this.pinchActive && this.pointers.size >= 2) {
                const arr = Array.from(this.pointers.values());
                const dx = arr[0].x - arr[1].x;
                const dy = arr[0].y - arr[1].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const scale = dist / (this.pinchInitialDist || 1);
                this._emit('pinch', { scale, distance: dist });
                return;
            }

            const moved = Math.hypot(pos.x - p.startX, pos.y - p.startY);
            if (!this.dragging && moved >= DRAG_THRESHOLD_PX) {
                this.dragging = true;
                this.dragPointerId = e.pointerId;
                this.dragStart = { x: p.startX, y: p.startY };
                this.dragHistory = [{ x: pos.x, y: pos.y, t: performance.now() }];
                this._emit('dragstart', { x: pos.x, y: pos.y, pointerId: e.pointerId });
            }
            if (this.dragging && e.pointerId === this.dragPointerId) {
                this.dragHistory.push({ x: pos.x, y: pos.y, t: performance.now() });
                if (this.dragHistory.length > 8) this.dragHistory.shift();
                this._emit('dragmove', { x: pos.x, y: pos.y, startX: p.startX, startY: p.startY, dx: pos.x - p.startX, dy: pos.y - p.startY, pointerId: e.pointerId });
            }
            this._emit('move', { x: pos.x, y: pos.y, pointerId: e.pointerId });
        }

        _onUp(e) {
            if (!this.enabled) return;
            const p = this.pointers.get(e.pointerId);
            if (!p) return;
            e.preventDefault();
            const pos = this._pos(e);
            const dt = performance.now() - p.startTime;
            const moved = Math.hypot(pos.x - p.startX, pos.y - p.startY);

            clearTimeout(this.longPressTimer);
            this.longPressTimer = null;

            if (this.pinchActive && this.pointers.size <= 2) {
                this.pinchActive = false;
                this._emit('pinchend', {});
            }

            if (this.dragging && e.pointerId === this.dragPointerId) {
                // フリック検出
                const h = this.dragHistory;
                if (h.length >= 2) {
                    const a = h[h.length - 2], b = h[h.length - 1];
                    const speed = Math.hypot(b.x - a.x, b.y - a.y) / Math.max(1, b.t - a.t);
                    if (speed >= FLICK_SPEED_THRESHOLD) {
                        this._emit('flick', { x: pos.x, y: pos.y, speed, pointerId: e.pointerId });
                    }
                }
                this._emit('dragend', { x: pos.x, y: pos.y, pointerId: e.pointerId });
                this.dragging = false;
                this.dragPointerId = -1;
            } else if (moved < DRAG_THRESHOLD_PX && dt < 400) {
                this._emit('tap', { x: pos.x, y: pos.y, pointerId: e.pointerId });
            }
            this._emit('up', { x: pos.x, y: pos.y, pointerId: e.pointerId });
            this.pointers.delete(e.pointerId);
        }

        _onCancel(e) {
            const p = this.pointers.get(e.pointerId);
            if (!p) return;
            clearTimeout(this.longPressTimer);
            this.longPressTimer = null;
            if (this.dragging && e.pointerId === this.dragPointerId) {
                this._emit('dragend', { x: p.x, y: p.y, pointerId: e.pointerId, cancelled: true });
                this.dragging = false;
                this.dragPointerId = -1;
            }
            if (this.pinchActive) {
                this.pinchActive = false;
                this._emit('pinchend', {});
            }
            this._emit('cancel', { pointerId: e.pointerId });
            this.pointers.delete(e.pointerId);
        }

        isDragging() { return this.dragging; }
        activeCount() { return this.pointers.size; }
    }

    BB.TouchInput = TouchInput;
})(window);
