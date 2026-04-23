/* =========================================================================
 * Block Blast Mobile Ultimate — Title Scene
 * -------------------------------------------------------------------------
 * アプリ起動直後に表示されるタイトル画面。
 *   - 背景: 漂う立体ブロックのパーティクル演出
 *   - 巨大なロゴとサブタイトル
 *   - 「TAP TO START」のパルス演出
 *   - 軽量な 3D 疑似回転を CSS / 2DCanvas で表現
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class TitleScene extends BB.BaseScene {
        constructor(el, app) {
            super('title', el);
            this.app = app;
            this.bgCanvas = null;
            this.bgCtx = null;
            this.particles = [];
            this.raf = 0;
            this.time = 0;
            this.started = false;
            this._build();
        }

        _build() {
            this.el.innerHTML = `
                <canvas class="title-bg" data-title-bg></canvas>
                <div class="title-overlay"></div>
                <div class="title-content">
                    <div class="title-badge">MOBILE ULTIMATE EDITION</div>
                    <h1 class="title-logo">
                        <span class="logo-word logo-block">BLOCK</span>
                        <span class="logo-word logo-blast">BLAST</span>
                    </h1>
                    <div class="title-sub">ハイパー・モバイル・ブロック・パズル</div>
                    <button class="title-start-btn" data-action="start">
                        <span class="start-label">TAP TO START</span>
                        <span class="start-pulse"></span>
                    </button>
                    <div class="title-footer">
                        <button class="title-mini-btn" data-action="terms">利用規約</button>
                        <button class="title-mini-btn" data-action="credits">クレジット</button>
                        <button class="title-mini-btn" data-action="settings">設定</button>
                    </div>
                    <div class="title-version">v1.0.0 • Build 20260423</div>
                </div>
            `;
            this.bgCanvas = this.el.querySelector('[data-title-bg]');
            this.bgCtx = this.bgCanvas.getContext('2d');

            this.el.querySelector('[data-action="start"]').addEventListener('click', () => {
                this._sm.go('menu');
            });
            this.el.querySelector('[data-action="terms"]').addEventListener('click', () => {
                this._sm.go('terms');
            });
            this.el.querySelector('[data-action="credits"]').addEventListener('click', () => {
                this._sm.go('credits');
            });
            this.el.querySelector('[data-action="settings"]').addEventListener('click', () => {
                this._sm.go('settings');
            });
        }

        enter() {
            this._resize();
            window.addEventListener('resize', this._resize = this._resize.bind(this));
            this._spawnParticles();
            this.started = true;
            this.time = 0;
            this._loop();
        }

        exit() {
            this.started = false;
            cancelAnimationFrame(this.raf);
            window.removeEventListener('resize', this._resize);
        }

        _resize() {
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            this.bgCanvas.width = Math.floor(this.el.clientWidth * dpr);
            this.bgCanvas.height = Math.floor(this.el.clientHeight * dpr);
            this.bgCanvas.style.width = this.el.clientWidth + 'px';
            this.bgCanvas.style.height = this.el.clientHeight + 'px';
            this.bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        _spawnParticles() {
            this.particles.length = 0;
            const w = this.el.clientWidth;
            const h = this.el.clientHeight;
            const n = Math.min(70, Math.floor((w * h) / 10000));
            const colors = ['#ff6b8a', '#6cbbf5', '#ffd54c', '#7ae6a0', '#b07aff', '#ff9f40'];
            for (let i = 0; i < n; i++) {
                this.particles.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    z: Math.random() * 1 + 0.1,
                    size: 12 + Math.random() * 34,
                    rot: Math.random() * Math.PI * 2,
                    rotSpeed: (Math.random() - 0.5) * 0.02,
                    speedY: -0.1 - Math.random() * 0.6,
                    speedX: (Math.random() - 0.5) * 0.3,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    phase: Math.random() * Math.PI * 2,
                });
            }
        }

        _loop() {
            if (!this.started) return;
            this.time += 1 / 60;
            this._render();
            this.raf = requestAnimationFrame(() => this._loop());
        }

        _render() {
            const ctx = this.bgCtx;
            const w = this.el.clientWidth;
            const h = this.el.clientHeight;
            const grad = ctx.createLinearGradient(0, 0, 0, h);
            grad.addColorStop(0, '#0c0f2a');
            grad.addColorStop(0.5, '#1a1145');
            grad.addColorStop(1, '#0a0820');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, w, h);

            // 星光
            ctx.fillStyle = 'rgba(255,255,255,0.08)';
            for (let i = 0; i < 60; i++) {
                const x = (i * 143 + (this.time * 10) % w) % w;
                const y = (i * 211 + (this.time * 3)) % h;
                ctx.fillRect(x, y, 2, 2);
            }

            // 漂うブロック
            for (const p of this.particles) {
                p.x += p.speedX + Math.sin(this.time + p.phase) * 0.15;
                p.y += p.speedY;
                p.rot += p.rotSpeed;
                if (p.y < -50) { p.y = h + 30; p.x = Math.random() * w; }
                this._drawBlock(ctx, p);
            }
        }

        _drawBlock(ctx, p) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.globalAlpha = 0.6 + p.z * 0.3;
            const s = p.size;
            const grad = ctx.createLinearGradient(-s, -s, s, s);
            grad.addColorStop(0, this._lighten(p.color, 0.3));
            grad.addColorStop(1, this._darken(p.color, 0.2));
            ctx.fillStyle = grad;
            ctx.beginPath();
            const r = s * 0.2;
            ctx.moveTo(-s / 2 + r, -s / 2);
            ctx.lineTo(s / 2 - r, -s / 2);
            ctx.arcTo(s / 2, -s / 2, s / 2, -s / 2 + r, r);
            ctx.lineTo(s / 2, s / 2 - r);
            ctx.arcTo(s / 2, s / 2, s / 2 - r, s / 2, r);
            ctx.lineTo(-s / 2 + r, s / 2);
            ctx.arcTo(-s / 2, s / 2, -s / 2, s / 2 - r, r);
            ctx.lineTo(-s / 2, -s / 2 + r);
            ctx.arcTo(-s / 2, -s / 2, -s / 2 + r, -s / 2, r);
            ctx.closePath();
            ctx.fill();
            ctx.globalAlpha = 0.3;
            ctx.fillStyle = 'rgba(255,255,255,0.35)';
            ctx.fillRect(-s / 2 + s * 0.1, -s / 2 + s * 0.1, s * 0.35, s * 0.15);
            ctx.restore();
        }

        _lighten(hex, amt) {
            const c = parseInt(hex.slice(1), 16);
            const r = Math.min(255, ((c >> 16) & 0xff) + 255 * amt);
            const g = Math.min(255, ((c >> 8) & 0xff) + 255 * amt);
            const b = Math.min(255, (c & 0xff) + 255 * amt);
            return 'rgb(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ')';
        }
        _darken(hex, amt) {
            const c = parseInt(hex.slice(1), 16);
            const r = Math.max(0, ((c >> 16) & 0xff) - 255 * amt);
            const g = Math.max(0, ((c >> 8) & 0xff) - 255 * amt);
            const b = Math.max(0, (c & 0xff) - 255 * amt);
            return 'rgb(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ')';
        }
    }

    BB.TitleScene = TitleScene;
})(window);
