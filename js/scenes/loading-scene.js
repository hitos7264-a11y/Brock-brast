/* =========================================================================
 * Block Blast Mobile Ultimate — Loading Scene
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class LoadingScene extends BB.BaseScene {
        constructor(el, app) {
            super('loading', el);
            this.app = app;
            this._build();
        }
        _build() {
            this.el.innerHTML = `
                <div class="loading-screen">
                    <div class="loading-logo">BLOCK BLAST</div>
                    <div class="loading-sub">MOBILE ULTIMATE</div>
                    <div class="loading-bar"><div class="loading-fill" data-loading-fill></div></div>
                    <div class="loading-tip" data-loading-tip>ヒント: 読み込み中</div>
                </div>
            `;
        }
        enter() {
            this.progress = 0;
            const fill = this.el.querySelector('[data-loading-fill]');
            const tip = this.el.querySelector('[data-loading-tip]');
            const tips = BB.TIPS_DATA || ['ブロックを隅から置くと、ラインが消しやすくなります。'];
            tip.textContent = tips[Math.floor(Math.random() * tips.length)];
            const id = setInterval(() => {
                this.progress += Math.random() * 10;
                if (this.progress >= 100) {
                    this.progress = 100;
                    fill.style.width = '100%';
                    clearInterval(id);
                    setTimeout(() => this._sm.go('title'), 400);
                } else {
                    fill.style.width = this.progress + '%';
                }
            }, 120);
        }
    }
    BB.LoadingScene = LoadingScene;
})(window);
