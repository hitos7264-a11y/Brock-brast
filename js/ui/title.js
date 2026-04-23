/* =========================================================================
 * Title UI — タイトル画面の挙動
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class TitleUI {
        constructor(screenMgr, audio) {
            this.screenMgr = screenMgr;
            this.audio = audio;
            this.startBtn = document.getElementById('title-start-btn');
            this.termsLink = document.getElementById('title-terms-link');
            this.privacyLink = document.getElementById('title-privacy-link');
            this.canvas = document.getElementById('title-canvas');
            this._bind();
            this._startCanvas();
        }

        _bind() {
            if (this.startBtn) {
                this.startBtn.addEventListener('click', () => {
                    if (this.audio) { this.audio.resume && this.audio.resume(); this.audio.seButton && this.audio.seButton(); }
                    this.screenMgr && this.screenMgr.show('main-menu');
                });
            }
            if (this.termsLink) {
                this.termsLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.screenMgr && this.screenMgr.show('terms-screen');
                });
            }
            if (this.privacyLink) {
                this.privacyLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.screenMgr && this.screenMgr.show('terms-screen');
                });
            }
        }

        _startCanvas() {
            if (!this.canvas) return;
            const c = this.canvas;
            const ctx = c.getContext('2d');
            if (!ctx) return;
            const resize = () => {
                const rect = c.getBoundingClientRect();
                const dpr = Math.min(window.devicePixelRatio || 1, 3);
                c.width = rect.width * dpr;
                c.height = rect.height * dpr;
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            };
            resize();
            window.addEventListener('resize', resize);
            const blocks = [];
            for (let i = 0; i < 26; i++) {
                blocks.push({
                    x: Math.random() * c.width, y: Math.random() * c.height,
                    size: 16 + Math.random() * 22,
                    vx: (Math.random() - 0.5) * 18, vy: (Math.random() - 0.5) * 18,
                    hue: Math.floor(Math.random() * 360), r: (Math.random() - 0.5) * 0.8,
                    rot: Math.random() * Math.PI * 2,
                });
            }
            let last = performance.now();
            const frame = (now) => {
                const dt = Math.min(0.05, (now - last) / 1000);
                last = now;
                const rect = c.getBoundingClientRect();
                ctx.clearRect(0, 0, rect.width, rect.height);
                for (const b of blocks) {
                    b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.r * dt;
                    if (b.x < -40) b.x = rect.width + 40;
                    if (b.x > rect.width + 40) b.x = -40;
                    if (b.y < -40) b.y = rect.height + 40;
                    if (b.y > rect.height + 40) b.y = -40;
                    ctx.save();
                    ctx.translate(b.x, b.y); ctx.rotate(b.rot);
                    const grad = ctx.createLinearGradient(-b.size / 2, -b.size / 2, b.size / 2, b.size / 2);
                    grad.addColorStop(0, `hsla(${b.hue}, 85%, 60%, 0.6)`);
                    grad.addColorStop(1, `hsla(${(b.hue + 40) % 360}, 85%, 45%, 0.2)`);
                    ctx.fillStyle = grad;
                    ctx.shadowColor = `hsla(${b.hue}, 85%, 55%, 0.9)`;
                    ctx.shadowBlur = 14;
                    ctx.fillRect(-b.size / 2, -b.size / 2, b.size, b.size);
                    ctx.restore();
                }
                this._raf = requestAnimationFrame(frame);
            };
            this._raf = requestAnimationFrame(frame);
        }
    }

    BB.TitleUI = TitleUI;
})(window);
