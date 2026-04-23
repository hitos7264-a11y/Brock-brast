/* =========================================================================
 * Block Blast Mobile Ultimate — Game Manager
 * -------------------------------------------------------------------------
 * ゲーム全体のライフサイクル（開始／一時停止／再開／終了／リトライ）や、
 * 現在のモード（クラシック／ストーリー／ボット対戦／エンドレス／タイム）、
 * 手札の更新、スコア・ボード・物理エンジン・レンダラーの調停を担当する。
 * ========================================================================= */
(function (global) {
    'use strict';

    const BB = global.BB || (global.BB = {});

    const GAME_MODES = {
        CLASSIC: 'classic',
        STORY: 'story',
        BOT: 'bot',
        ENDLESS: 'endless',
        TIME: 'time',
        PUZZLE: 'puzzle',
    };

    class GameManager {
        constructor(opts) {
            opts = opts || {};
            this.mode = GAME_MODES.CLASSIC;
            this.difficulty = 'normal';
            this.board = new BB.Board(8);
            this.rng = new BB.Random(Date.now() ^ 0x9E3779B1);
            this.pieceGen = new BB.PieceGenerator(BB.BLOCKS_DATA, this.rng);
            this.scoring = new BB.Scoring();
            this.hand = [];
            this.selectedIndex = -1;
            this.hoverCells = [];
            this.state = 'idle'; // idle | playing | paused | gameover
            this.turn = 0;
            this.mutations = [];
            this.activeItems = [];
            this.eventListeners = [];
            this.storyProgress = { chapter: 1, scene: 1 };
            this.timeLimit = 0;
            this.timeElapsed = 0;
            this.bot = null;
            this.aiTurnPending = false;
            this.twoPlayer = false;
            this.secondaryScore = 0;
            this.config = opts.config || {};
        }

        on(event, fn) {
            this.eventListeners.push({ event, fn });
        }

        emit(event, payload) {
            for (const l of this.eventListeners) {
                if (l.event === event) {
                    try { l.fn(payload); } catch (e) { console.error('emit error', e); }
                }
            }
        }

        start(mode, options) {
            options = options || {};
            const normalizedMode = mode === 'timeattack' ? GAME_MODES.TIME : mode;
            this.mode = normalizedMode || GAME_MODES.CLASSIC;
            this.difficulty = options.difficulty || 'normal';
            this.board.reset();
            this.scoring.reset();
            this.hand = [];
            this.selectedIndex = -1;
            this.turn = 0;
            this.timeElapsed = 0;
            this.state = 'playing';
            this.twoPlayer = (this.mode === GAME_MODES.BOT);

            // ピース生成戦略の切り替え
            if (this.mode === GAME_MODES.STORY) {
                this.pieceGen.setStrategy('balanced');
                const chapter = options.chapter || 1;
                const scene = options.scene || 1;
                this.storyProgress = { chapter, scene };
                const queue = (BB.STORY_PIECE_QUEUES && BB.STORY_PIECE_QUEUES[chapter]) || [];
                this.pieceGen.setStoryQueue(queue);
            } else if (this.mode === GAME_MODES.BOT) {
                this.pieceGen.setStrategy('challenge');
                this.bot = new BB.Bot(options.botLevel || 'normal', this);
            } else if (this.mode === GAME_MODES.TIME) {
                this.pieceGen.setStrategy('aggressive');
                this.timeLimit = options.timeLimit || 120;
            } else {
                this.pieceGen.setStrategy('balanced');
            }

            this._refillHand();
            this.emit('start', { mode: this.mode, difficulty: this.difficulty });
            this.emit('handUpdated', { hand: this.hand });
        }

        pause() {
            if (this.state === 'playing') {
                this.state = 'paused';
                this.emit('pause', {});
            }
        }

        resume() {
            if (this.state === 'paused') {
                this.state = 'playing';
                this.emit('resume', {});
            }
        }

        retry() {
            const prev = { mode: this.mode, difficulty: this.difficulty };
            this.start(prev.mode, { difficulty: prev.difficulty });
        }

        abort() {
            this.state = 'idle';
            this.emit('abort', {});
        }

        selectPiece(index) {
            if (index < 0 || index >= this.hand.length) {
                this.selectedIndex = -1;
                return;
            }
            if (this.hand[index].consumed) return;
            this.selectedIndex = index;
            this.emit('pieceSelected', { index, piece: this.hand[index] });
        }

        placeSelectedAt(x, y) {
            if (this.state !== 'playing') return false;
            if (this.selectedIndex < 0) return false;
            const piece = this.hand[this.selectedIndex];
            if (!piece || piece.consumed) return false;
            if (!this.board.canPlace(piece.shape, x, y)) return false;

            const result = this.board.place(piece.shape, x, y, {
                colorId: piece.colorId,
                blockId: piece.id,
                time: Date.now(),
            });
            piece.consumed = true;
            this.turn++;
            this.scoring.registerCombo(result);
            const gained = this.scoring.applyPlacementScore(result);

            this.emit('placed', {
                piece, x, y, result, gained, by: 'player'
            });

            this.selectedIndex = -1;

            // 手札が全部消費されたら次の手札を生成
            const allConsumed = this.hand.every(p => p.consumed);
            if (allConsumed) {
                this._refillHand();
                this.emit('handUpdated', { hand: this.hand });
            }

            // ゲームオーバー判定
            if (!this.board.hasAnyValidMove(this.hand)) {
                this._endGame('no-moves');
                return true;
            }

            // ボット対戦: プレイヤーの手番後にボット
            if (this.mode === GAME_MODES.BOT && this.bot && this.state === 'playing') {
                this.aiTurnPending = true;
                setTimeout(() => this._runBotTurn(), 600 + this.rng.nextInt(0, 800));
            }

            return true;
        }

        _runBotTurn() {
            if (!this.bot || this.state !== 'playing') return;
            const decision = this.bot.decide(this.board, this.hand);
            if (!decision) {
                this._endGame('bot-stuck');
                return;
            }
            const piece = this.hand[decision.pieceIndex];
            if (!piece) return;
            const result = this.board.place(piece.shape, decision.x, decision.y, {
                colorId: piece.colorId,
                blockId: piece.id,
                time: Date.now(),
            });
            piece.consumed = true;
            const gained = Math.round(result.scoreInfo.total);
            this.secondaryScore += gained;
            this.emit('placed', {
                piece, x: decision.x, y: decision.y, result, gained, by: 'bot'
            });
            const allConsumed = this.hand.every(p => p.consumed);
            if (allConsumed) {
                this._refillHand();
                this.emit('handUpdated', { hand: this.hand });
            }
            if (!this.board.hasAnyValidMove(this.hand)) {
                this._endGame('bot-no-moves');
            }
            this.aiTurnPending = false;
        }

        _refillHand() {
            // 難易度によってはコンフォート生成を入れる
            if (this.difficulty === 'easy' || this.mode === GAME_MODES.STORY) {
                this.hand = this.pieceGen.generateComfortHand(this.board);
            } else {
                this.hand = this.pieceGen.generateHand();
            }
        }

        useItem(itemId, target) {
            const item = (BB.ITEMS_DATA || []).find(i => i.id === itemId);
            if (!item) return false;
            this.emit('itemUsed', { itemId, item, target });
            if (item.effect === 'clear-row' && target && target.y != null) {
                for (let x = 0; x < this.board.size; x++) {
                    if (this.board.grid[target.y][x] !== 0) {
                        this.board.grid[target.y][x] = 0;
                        this.board._resetMeta(x, target.y);
                    }
                }
                this.emit('boardChanged', {});
            } else if (item.effect === 'clear-column' && target && target.x != null) {
                for (let y = 0; y < this.board.size; y++) {
                    if (this.board.grid[y][target.x] !== 0) {
                        this.board.grid[y][target.x] = 0;
                        this.board._resetMeta(target.x, y);
                    }
                }
                this.emit('boardChanged', {});
            } else if (item.effect === 'clear-color') {
                const c = target ? target.colorId : 1;
                for (let y = 0; y < this.board.size; y++) {
                    for (let x = 0; x < this.board.size; x++) {
                        if (this.board.grid[y][x] === c) {
                            this.board.grid[y][x] = 0;
                            this.board._resetMeta(x, y);
                        }
                    }
                }
                this.emit('boardChanged', {});
            } else if (item.effect === 'shuffle') {
                this._refillHand();
                this.emit('handUpdated', { hand: this.hand });
            } else if (item.effect === 'bomb' && target) {
                for (let dy = -1; dy <= 1; dy++) {
                    for (let dx = -1; dx <= 1; dx++) {
                        const x = target.x + dx, y = target.y + dy;
                        if (this.board.inBounds(x, y) && this.board.grid[y][x] !== 0) {
                            this.board.grid[y][x] = 0;
                            this.board._resetMeta(x, y);
                        }
                    }
                }
                this.emit('boardChanged', {});
            }
            return true;
        }

        tick(dt) {
            if (this.state !== 'playing') return;
            if (this.mode === GAME_MODES.TIME) {
                this.timeElapsed += dt;
                if (this.timeElapsed >= this.timeLimit) {
                    this._endGame('time-up');
                }
            }
        }

        _endGame(reason) {
            this.state = 'gameover';
            this.scoring.gameOver();
            this.emit('gameover', {
                reason,
                score: this.scoring.score,
                best: this.scoring.bestScore,
                combo: this.scoring.maxCombo,
                mode: this.mode,
                secondaryScore: this.secondaryScore,
                turn: this.turn,
            });
        }

        serialize() {
            return {
                mode: this.mode,
                difficulty: this.difficulty,
                board: this.board.serialize(),
                scoring: this.scoring.serialize(),
                turn: this.turn,
                storyProgress: this.storyProgress,
            };
        }

        deserialize(d) {
            if (!d) return;
            this.mode = d.mode;
            this.difficulty = d.difficulty;
            this.board.deserialize(d.board);
            this.scoring.deserialize(d.scoring);
            this.turn = d.turn || 0;
            this.storyProgress = d.storyProgress || { chapter: 1, scene: 1 };
        }
    }

    BB.GameManager = GameManager;
    BB.GAME_MODES = GAME_MODES;
})(window);
