/* =========================================================================
 * Game Controller — UI 層から呼び出される高レベル API
 * GameManager に対する薄いラッパー。シーン間の遷移と絡む処理を集約。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class GameController {
        constructor(game, ui) {
            this.game = game;
            this.ui = ui;
            this._bind();
        }

        _bind() {
            const g = this.game;
            g.on('placed', (e) => this.ui && this.ui.onPlaced && this.ui.onPlaced(e));
            g.on('handUpdated', (e) => this.ui && this.ui.onHandUpdated && this.ui.onHandUpdated(e));
            g.on('gameover', (e) => this.ui && this.ui.onGameOver && this.ui.onGameOver(e));
            g.on('start', (e) => this.ui && this.ui.onStart && this.ui.onStart(e));
        }

        newClassic(opts) { this.game.start(BB.GAME_MODES.CLASSIC, opts); }
        newStory(opts) { this.game.start(BB.GAME_MODES.STORY, opts); }
        newBot(opts) { this.game.start(BB.GAME_MODES.BOT, opts); }
        newEndless(opts) { this.game.start(BB.GAME_MODES.ENDLESS, opts); }
        newTime(opts) { this.game.start(BB.GAME_MODES.TIME, opts); }
    }

    BB.GameController = GameController;
})(window);
