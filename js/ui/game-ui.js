/* =========================================================================
 * Game UI — ゲームプレイ中の HUD、盤面描画、ピーストレイ、ボタン
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class GameUI {
        constructor(opts) {
            this.game = opts.game;
            this.audio = opts.audio;
            this.screenMgr = opts.screenMgr;
            this.modal = opts.modal;
            this.toast = opts.toast;
            this.canvas = this._getByIds(['game-board-canvas', 'game-canvas']);
            this.fxCanvas = this._getByIds(['game-effects-canvas', 'game-fx-canvas']);
            this.tray = this._getByIds(['game-tray', 'piece-tray']);
            this.scoreEl = document.getElementById('game-score');
            this.comboEl = document.getElementById('game-combo');
            this.levelEl = document.getElementById('game-level');
            this.goldEl = this._getByIds(['game-gold']);
            this.gemsEl = this._getByIds(['game-gems']);
            this.bestEl = this._getByIds(['game-high-score', 'game-best']);
            this.oppScoreEl = this._getByIds(['game-opp-score', 'user-battle-score']);
            this.pauseBtn = document.getElementById('game-pause-btn');
            this.retryBtn = document.getElementById('game-retry-btn');
            this.exitBtn = document.getElementById('game-exit-btn');
            this.itemBar = document.getElementById('game-item-bar');
            this.boardEl = this._getByIds(['game-board-canvas', 'game-board']);
            this.renderer = null;
            this._fallbackRaf = 0;
            this.touch = null;
            this.drag = null;
            this._bindBtns();
            this._bindGame();
        }

        _getByIds(ids) {
            for (const id of ids) {
                const el = document.getElementById(id);
                if (el) return el;
            }
            return null;
        }

        _bindBtns() {
            const se = () => this.audio && this.audio.seButton && this.audio.seButton();
            if (this.pauseBtn) this.pauseBtn.addEventListener('click', () => { se(); this._togglePause(); });
            if (this.retryBtn) this.retryBtn.addEventListener('click', () => { se(); this.game.retry(); });
            if (this.exitBtn) this.exitBtn.addEventListener('click', () => { se(); this._confirmExit(); });
        }

        _togglePause() {
            if (this.game.state === 'playing') {
                this.game.pause();
                this.modal && this.modal.open({
                    title: 'ポーズ',
                    message: 'ゲームを一時停止中です',
                    buttons: [
                        { label: '再開', type: 'primary', onClick: () => this.game.resume() },
                        { label: '終了', type: 'secondary', onClick: () => { this.game.abort(); this.screenMgr.show('main-menu'); } },
                    ]
                });
            }
        }

        _confirmExit() {
            this.modal && this.modal.open({
                title: 'ゲーム終了',
                message: '現在のゲームを終了してメニューに戻りますか？',
                buttons: [
                    { label: 'キャンセル', type: 'secondary' },
                    { label: '終了', type: 'danger', onClick: () => { this.game.abort(); this.screenMgr.show('main-menu'); } },
                ]
            });
        }

        _bindGame() {
            this.game.on('start', (e) => this._onStart(e));
            this.game.on('placed', (e) => this._onPlaced(e));
            this.game.on('handUpdated', (e) => this._renderHand(e.hand));
            this.game.on('gameover', (e) => this._onGameOver(e));
            this.game.scoring.on && this.game.scoring.on('score', () => this._updateHud());
            this.game.scoring.on && this.game.scoring.on('gold', () => this._updateHud());
            this.game.scoring.on && this.game.scoring.on('gems', () => this._updateHud());
            this.game.scoring.on && this.game.scoring.on('combo', () => this._updateHud());
        }

        _onStart(e) {
            this._updateHud();
            this._renderHand(this.game.hand);
            this._initRenderer();
        }

        _onPlaced(e) {
            if (this.audio) {
                if (e.result && (e.result.clearedLines.length + e.result.clearedColumns.length > 0)) {
                    this.audio.seClear && this.audio.seClear();
                } else {
                    this.audio.sePlace && this.audio.sePlace();
                }
                if (e.result.comboCounter > 1) this.audio.seCombo && this.audio.seCombo(e.result.comboCounter);
            }
            this._updateHud();
            this._renderHand(this.game.hand);
            if (this.toast && e.result.scoreInfo.total > 200 && e.by === 'player') {
                this.toast.success('+' + e.gained);
            }
        }

        _onGameOver(e) {
            if (this.audio && this.audio.seGameOver) this.audio.seGameOver();
            this.modal && this.modal.open({
                title: e.mode === 'bot' ? 'ゲーム終了' : 'ゲームオーバー',
                html: this._gameOverHtml(e),
                buttons: [
                    { label: 'もう一度', type: 'primary', onClick: () => this.game.retry() },
                    { label: 'メニュー', type: 'secondary', onClick: () => this.screenMgr.show('main-menu') },
                ]
            });
        }

        _gameOverHtml(e) {
            return `
                <div class="gameover-summary">
                  <div><span>スコア</span><strong>${e.score.toLocaleString()}</strong></div>
                  <div><span>ベスト</span><strong>${e.best.toLocaleString()}</strong></div>
                  <div><span>最大コンボ</span><strong>${e.combo}</strong></div>
                  ${e.mode === 'bot' ? `<div><span>ボット</span><strong>${e.secondaryScore.toLocaleString()}</strong></div>` : ''}
                  <div><span>ターン数</span><strong>${e.turn}</strong></div>
                </div>`;
        }

        _renderHand(hand) {
            if (!this.tray) return;
            this.tray.innerHTML = '';
            hand.forEach((p, i) => {
                const el = document.createElement('div');
                el.className = 'tray-slot' + (p.consumed ? ' consumed empty' : '');
                el.setAttribute('data-piece-index', String(i));
                if (!p.consumed) {
                    const pieceWrap = document.createElement('div');
                    pieceWrap.className = 'block-piece';
                    const svg = this._pieceSvg(p);
                    pieceWrap.appendChild(svg);
                    el.appendChild(pieceWrap);
                }
                this.tray.appendChild(el);
            });
        }

        _pieceSvg(piece) {
            const svgNs = 'http://www.w3.org/2000/svg';
            const s = piece.shape;
            let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
            s.cells.forEach(c => {
                if (c.dx < minX) minX = c.dx;
                if (c.dy < minY) minY = c.dy;
                if (c.dx > maxX) maxX = c.dx;
                if (c.dy > maxY) maxY = c.dy;
            });
            const W = maxX - minX + 1, H = maxY - minY + 1;
            const svg = document.createElementNS(svgNs, 'svg');
            svg.setAttribute('viewBox', `0 0 ${W * 10} ${H * 10}`);
            svg.setAttribute('width', String(Math.max(32, W * 20)));
            svg.setAttribute('height', String(Math.max(32, H * 20)));
            const colorData = (BB.COLORS_DATA || [])[piece.colorId - 1] || { primary: '#4fc3f7', secondary: '#29b6f6' };
            s.cells.forEach(c => {
                const rect = document.createElementNS(svgNs, 'rect');
                rect.setAttribute('x', (c.dx - minX) * 10 + 0.5);
                rect.setAttribute('y', (c.dy - minY) * 10 + 0.5);
                rect.setAttribute('width', 9);
                rect.setAttribute('height', 9);
                rect.setAttribute('rx', 1.5);
                rect.setAttribute('fill', colorData.primary);
                rect.setAttribute('stroke', colorData.secondary);
                rect.setAttribute('stroke-width', 0.6);
                svg.appendChild(rect);
            });
            return svg;
        }

        _updateHud() {
            const s = this.game.scoring;
            if (this.scoreEl) this.scoreEl.textContent = s.score.toLocaleString();
            if (this.comboEl) this.comboEl.textContent = 'x' + s.combo;
            if (this.bestEl) this.bestEl.textContent = s.bestScore.toLocaleString();
            if (this.levelEl) this.levelEl.textContent = 'Lv.' + s.level;
            if (this.goldEl) this.goldEl.textContent = s.gold.toLocaleString();
            if (this.gemsEl) this.gemsEl.textContent = s.gems.toLocaleString();
            if (this.oppScoreEl && this.game.mode === 'bot') {
                this.oppScoreEl.textContent = this.game.secondaryScore.toLocaleString();
            }
        }

        _initRenderer() {
            if (!this.canvas || this.renderer) return;
            if (BB.HighResRenderer) {
                this.renderer = new BB.HighResRenderer(this.canvas, this.fxCanvas, this.game);
                this.renderer.start && this.renderer.start();
            } else {
                this._startFallbackRenderLoop();
            }
            if (this.boardEl && BB.TouchInput && BB.DragController) {
                this.touch = new BB.TouchInput(this.boardEl);
                this.drag = new BB.DragController({
                    game: this.game, touch: this.touch, boardEl: this.boardEl, trayEl: this.tray, renderer: this.renderer,
                });
            }
        }

        _startFallbackRenderLoop() {
            const ctx = this.canvas.getContext('2d');
            if (!ctx) return;
            const draw = () => {
                const rect = this.canvas.getBoundingClientRect();
                const dpr = Math.min(window.devicePixelRatio || 1, 2);
                const w = Math.max(1, Math.floor(rect.width));
                const h = Math.max(1, Math.floor(rect.height));
                if (this.canvas.width !== Math.floor(w * dpr) || this.canvas.height !== Math.floor(h * dpr)) {
                    this.canvas.width = Math.floor(w * dpr);
                    this.canvas.height = Math.floor(h * dpr);
                }
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                this._drawBoardFallback(ctx, w, h);
                this._fallbackRaf = requestAnimationFrame(draw);
            };
            draw();
        }

        _drawBoardFallback(ctx, width, height) {
            const board = this.game && this.game.board;
            if (!board) return;
            const size = board.size || 8;
            const cell = Math.min(width, height) / size;
            const boardW = cell * size;
            const boardH = cell * size;
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = '#0f1738';
            ctx.fillRect(0, 0, boardW, boardH);
            for (let y = 0; y < size; y++) {
                for (let x = 0; x < size; x++) {
                    const px = x * cell;
                    const py = y * cell;
                    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
                    ctx.strokeRect(px + 0.5, py + 0.5, cell - 1, cell - 1);
                    const v = board.grid[y][x];
                    if (!v) continue;
                    const c = (BB.COLORS_DATA || [])[v - 1];
                    ctx.fillStyle = (c && c.primary) || '#59c6ff';
                    ctx.fillRect(px + 2, py + 2, cell - 4, cell - 4);
                }
            }
        }
    }

    BB.GameUI = GameUI;
})(window);
