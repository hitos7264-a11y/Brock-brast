/* =========================================================================
 * Block Blast Mobile Ultimate — Credits Scene
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class CreditsScene extends BB.BaseScene {
        constructor(el, app) {
            super('credits', el);
            this.app = app;
            this._build();
        }
        _build() {
            this.el.innerHTML = `
                <header class="credits-header">
                    <button class="btn-ghost" data-back>← 戻る</button>
                    <h2>クレジット</h2>
                    <div></div>
                </header>
                <section class="credits-body">
                    <div class="credits-logo">BLOCK BLAST<br/><small>MOBILE ULTIMATE</small></div>
                    <div class="credits-block">
                        <h3>Game Design</h3>
                        <p>BB Studio Creative Division</p>
                    </div>
                    <div class="credits-block">
                        <h3>Engineering</h3>
                        <p>BB Studio Mobile Engineering Team</p>
                    </div>
                    <div class="credits-block">
                        <h3>Art &amp; Animation</h3>
                        <p>Polygon Dreams Studio / Hyper Pixel Works</p>
                    </div>
                    <div class="credits-block">
                        <h3>Music &amp; Sound</h3>
                        <p>Aurora Tone / Lumen Audio</p>
                    </div>
                    <div class="credits-block">
                        <h3>Special Thanks</h3>
                        <p>全プレイヤーの皆さま、コミュニティモデレーター、ベータテスター一同</p>
                    </div>
                    <p class="credits-copy">© 2026 BB Studio. All rights reserved.</p>
                </section>
            `;
            this.el.querySelector('[data-back]').addEventListener('click', () => this._sm.back());
        }
        enter() {}
    }
    BB.CreditsScene = CreditsScene;
})(window);
