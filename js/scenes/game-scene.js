/* =========================================================================
 * Block Blast Mobile Ultimate — Game Scene
 * -------------------------------------------------------------------------
 * メインのプレイ画面。盤面 Canvas、HUD、ピーストレイ、操作、ポーズを統合。
 * モバイル縦持ち専用レイアウトとして設計される。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class GameScene extends BB.BaseScene {
        constructor(el, app) {
            super('game', el);
            this.app = app;
            this.game = app.game;
            this.renderer = null;
            this.hud = null;
            this.tray = null;
            this.touch = null;
            this.drag = null;
            this.raf = 0;
            this._loopRunning = false;
            this._lastTime = 0;
            this._build();
        }

        _build() {
            this.el.innerHTML = `
                <div class="game-topbar">
                    <button class="btn-ghost" data-action="pause">⏸</button>
                    <div class="hud-center">
                        <div class="hud-score">
                            <div class="hud-label">SCORE</div>
                            <div class="hud-value" data-hud="score">0</div>
                        </div>
                        <div class="hud-combo"><span data-hud="combo">-</span></div>
                        <div class="hud-best">
                            <div class="hud-label">BEST</div>
                            <div class="hud-value" data-hud="best">0</div>
                        </div>
                    </div>
                    <button class="btn-ghost" data-action="items">🎒</button>
                </div>

                <div class="game-subbar">
                    <span class="hud-chip gold"><i>G</i><b data-hud="gold">0</b></span>
                    <span class="hud-chip gem"><i>♦</i><b data-hud="gems">0</b></span>
                    <span class="hud-chip level"><i>Lv</i><b data-hud="level">1</b></span>
                    <span class="hud-chip turn"><b data-hud="turn">Turn 0</b></span>
                    <span class="hud-chip time" data-hud="time-wrap" style="display:none"><i>⏱</i><b data-hud="time">--:--</b></span>
                </div>

                <div class="game-bot-strip" data-bot-strip style="display:none">
                    <div class="bot-left">
                        <div class="bot-avatar">🤖</div>
                        <div>
                            <div class="bot-label">AI OPPONENT</div>
                            <div class="bot-name" data-hud="bot-name">—</div>
                        </div>
                    </div>
                    <div class="bot-right">
                        <div class="bot-score-label">BOT SCORE</div>
                        <div class="bot-score" data-hud="bot-score">0</div>
                    </div>
                </div>

                <div class="game-board-wrap" data-board-wrap>
                    <canvas class="game-board" data-board-canvas></canvas>
                    <canvas class="game-board-fx" data-fx-canvas></canvas>
                </div>

                <div class="game-tray" data-tray></div>

                <div class="game-actions">
                    <button class="action-btn" data-action="hint">💡 ヒント</button>
                    <button class="action-btn" data-action="shuffle">🔀 シャッフル (10💎)</button>
                    <button class="action-btn" data-action="bomb">💣 爆弾 (5💎)</button>
                </div>
            `;

            this.boardWrap = this.el.querySelector('[data-board-wrap]');
            this.boardCanvas = this.el.querySelector('[data-board-canvas]');
            this.fxCanvas = this.el.querySelector('[data-fx-canvas]');
            this.trayEl = this.el.querySelector('[data-tray]');

            this.el.querySelector('[data-action="pause"]').addEventListener('click', () => this._pause());
            this.el.querySelector('[data-action="items"]').addEventListener('click', () => this._openItems());
            this.el.querySelector('[data-action="hint"]').addEventListener('click', () => this._hint());
            this.el.querySelector('[data-action="shuffle"]').addEventListener('click', () => this._shuffle());
            this.el.querySelector('[data-action="bomb"]').addEventListener('click', () => this._toast('爆弾: 盤面をタップして使用'));
        }

        enter(params) {
            const mode = (params && params.mode) || BB.GAME_MODES.CLASSIC;
            const difficulty = (params && params.difficulty) || this.app.config.get('difficulty') || 'normal';
            const botLevel = (params && params.botLevel) || 'normal';
            const options = { difficulty, botLevel };
            if (mode === 'time') options.timeLimit = 120;

            // レンダラ初期化
            this.renderer = new BB.Renderer(this.boardCanvas, this.fxCanvas, this.game);
            this.renderer.setConfig(this.app.config);
            this.hud = new BB.HUD(this.el, this.game);
            this.tray = new BB.PieceTray(this.trayEl, this.game);
            this.touch = new BB.TouchInput(this.boardWrap);
            this.drag = new BB.DragController({
                game: this.game,
                touch: this.touch,
                boardEl: this.boardCanvas,
                trayEl: this.trayEl,
                renderer: this.renderer,
            });

            // トレイもタッチでドラッグを開始したいので boardWrap に限らず document で hook
            this._trayTouch = new BB.TouchInput(this.trayEl);
            // ドラッグコントローラはトレイで発火した場合にも作用するよう二重リスナーを張る
            this._trayTouch.addListener('down', p => this.drag._handleDown({ x: p.x, y: p.y }));
            this._trayTouch.addListener('dragstart', p => this.drag._handleDragStart(p));
            this._trayTouch.addListener('dragmove', p => this.drag._handleDragMove(p));
            this._trayTouch.addListener('dragend', p => this.drag._handleDragEnd(p));
            this._trayTouch.addListener('tap', p => this.drag._handleTap(p));

            // ボット対戦表示
            const strip = this.el.querySelector('[data-bot-strip]');
            strip.style.display = (mode === 'bot') ? '' : 'none';

            // ゲーム開始
            this.game.secondaryScore = 0;
            this.game.start(mode, options);

            // ゲームオーバーハンドラ
            this.game.on('gameover', (p) => this._onGameOver(p));

            this._resize();
            window.addEventListener('resize', this._onResize = () => this._resize());

            this._lastTime = performance.now();
            this._loopRunning = true;
            this._loop();
        }

        exit() {
            this._loopRunning = false;
            cancelAnimationFrame(this.raf);
            window.removeEventListener('resize', this._onResize);
            if (this.touch) this.touch.detach();
            if (this._trayTouch) this._trayTouch.detach();
            if (this.renderer && this.renderer.dispose) this.renderer.dispose();
        }

        _resize() {
            const wrap = this.boardWrap;
            const size = Math.min(wrap.clientWidth, wrap.clientHeight);
            this.boardCanvas.style.width = size + 'px';
            this.boardCanvas.style.height = size + 'px';
            this.fxCanvas.style.width = size + 'px';
            this.fxCanvas.style.height = size + 'px';
            const dpr = Math.min(this.app.config.get('highRes') ? 3 : 2, window.devicePixelRatio || 1);
            this.boardCanvas.width = Math.floor(size * dpr);
            this.boardCanvas.height = Math.floor(size * dpr);
            this.fxCanvas.width = Math.floor(size * dpr);
            this.fxCanvas.height = Math.floor(size * dpr);
            if (this.renderer && this.renderer.onResize) this.renderer.onResize(dpr);
        }

        _loop() {
            if (!this._loopRunning) return;
            const now = performance.now();
            const dt = Math.min(0.1, (now - this._lastTime) / 1000);
            this._lastTime = now;
            this.game.tick(dt);
            if (this.renderer && this.renderer.draw) this.renderer.draw(dt);
            if (this.hud) this.hud.update();
            this.raf = requestAnimationFrame(() => this._loop());
        }

        _pause() {
            this.game.pause();
            const c = document.createElement('div');
            c.innerHTML = '<h3 class="modal-title">ポーズ</h3><p class="modal-text">ゲームは一時停止中です。</p>';
            this.app.ui.showModal(c, {
                dismissible: false,
                buttons: [
                    { label: '再開',     className: 'btn-primary', onClick: () => this.game.resume() },
                    { label: 'やり直し', className: 'btn-ghost',   onClick: () => this.game.retry() },
                    { label: 'メニューへ', className: 'btn-danger', onClick: () => { this.game.abort(); this._sm.go('menu'); } },
                ],
            });
        }

        _onGameOver(info) {
            const c = document.createElement('div');
            c.innerHTML = `
                <h3 class="modal-title">GAME OVER</h3>
                <div class="gameover-stats">
                    <div>SCORE: <strong>${info.score}</strong></div>
                    <div>BEST: <strong>${info.best}</strong></div>
                    <div>MAX COMBO: <strong>x${info.combo}</strong></div>
                    <div>TURN: <strong>${info.turn}</strong></div>
                    ${info.mode === 'bot' ? `<div>BOT: <strong>${info.secondaryScore}</strong></div>
                    <div class="verdict">${info.score > info.secondaryScore ? '🏆 勝利!' : '😵 敗北'}</div>` : ''}
                </div>
            `;
            this.app.ui.showModal(c, {
                dismissible: false,
                buttons: [
                    { label: 'もう一度', className: 'btn-primary', onClick: () => this.game.retry() },
                    { label: 'メニューへ', className: 'btn-ghost', onClick: () => this._sm.go('menu') },
                ],
            });
        }

        _hint() {
            if (this.game.selectedIndex < 0) {
                this.app.ui.toast('ピースを 1 つ選んでからヒントを使ってください');
                return;
            }
            const piece = this.game.hand[this.game.selectedIndex];
            const places = this.game.board.listValidPlacements(piece.shape);
            if (places.length === 0) return;
            const best = places[0];
            if (this.renderer.setHintCell) this.renderer.setHintCell(best);
        }

        _shuffle() {
            if (!this.game.scoring.spendGems(10)) {
                this.app.ui.toast('💎 が足りません');
                return;
            }
            this.game._refillHand();
            this.game.emit('handUpdated', { hand: this.game.hand });
            this.app.ui.toast('手札をシャッフルしました', { type: 'success' });
        }

        _openItems() {
            this._sm.go('items', { fromGame: true });
        }

        _toast(msg) {
            this.app.ui.toast(msg);
        }
    }

    BB.GameScene = GameScene;
})(window);
