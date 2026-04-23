/* =========================================================================
 * Block Blast Mobile Ultimate — Input Handler (Engine Level)
 * -------------------------------------------------------------------------
 * 低レベルの入力デバイス抽象化層。キー、マウス、タッチをまとめて扱う。
 * 実際のゲームロジックは js/input/*.js が担当し、こちらはデバッグ／メニュー
 * 用のキーボードショートカットなどを処理する。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class InputHandler {
        constructor() {
            this.keys = Object.create(null);
            this.shortcuts = [];
            this._onKeyDown = this._onKeyDown.bind(this);
            this._onKeyUp = this._onKeyUp.bind(this);
            window.addEventListener('keydown', this._onKeyDown);
            window.addEventListener('keyup', this._onKeyUp);
        }

        _onKeyDown(e) {
            this.keys[e.code] = true;
            for (const sc of this.shortcuts) {
                if (sc.code === e.code &&
                    (sc.shift == null || sc.shift === e.shiftKey) &&
                    (sc.ctrl == null || sc.ctrl === (e.ctrlKey || e.metaKey)) &&
                    (sc.alt == null || sc.alt === e.altKey)) {
                    sc.fn(e);
                }
            }
        }

        _onKeyUp(e) { this.keys[e.code] = false; }

        isDown(code) { return !!this.keys[code]; }

        register(code, fn, modifiers) {
            const sc = Object.assign({ code, fn }, modifiers || {});
            this.shortcuts.push(sc);
        }
    }

    BB.InputHandler = InputHandler;
})(window);
