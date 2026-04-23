/* =========================================================================
 * Block Blast Mobile Ultimate — Theme Manager
 * -------------------------------------------------------------------------
 * テーマ (ダーク / ライト / ネオン / パステル / クラシック) を切り替える。
 * body の data-theme 属性を変更することで CSS 変数を切り替える。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class ThemeManager {
        constructor(config) {
            this.config = config;
            this.current = 'dark';
        }
        apply(theme) {
            this.current = theme || this.current;
            document.body.setAttribute('data-theme', this.current);
        }
        loadFromConfig() {
            const t = this.config.get('theme') || 'dark';
            this.apply(t);
        }
    }
    BB.ThemeManager = ThemeManager;
})(window);
