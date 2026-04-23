/* =========================================================================
 * Block Blast Mobile Ultimate — Bot (AI Opponent)
 * -------------------------------------------------------------------------
 * 難易度別に動作するボット AI。
 *   'beginner' — ランダム配置
 *   'easy'     — 評価関数の 1手先読み（簡易）
 *   'normal'   — 1手先読みの評価関数
 *   'hard'     — 2手先読み + 空スペース評価
 *   'expert'   — 3手先読み + ライン完成優先 + 孤立ペナルティ
 *   'master'   — 3手先読み + モンテカルロ風シミュレーション + キャラ特性
 *
 * 外部から decide(board, hand) を呼び、配置決定を返す:
 *   { pieceIndex, x, y, score }
 * ========================================================================= */
(function (global) {
    'use strict';

    const BB = global.BB || (global.BB = {});

    const LEVEL_PARAMS = {
        beginner: { depth: 0, samples: 0, weightEmpty: 1.0, weightIsolated: 0.0, weightClear: 1.0, randomness: 0.9 },
        easy:     { depth: 1, samples: 0, weightEmpty: 1.0, weightIsolated: 0.5, weightClear: 2.0, randomness: 0.6 },
        normal:   { depth: 1, samples: 0, weightEmpty: 1.2, weightIsolated: 1.0, weightClear: 3.0, randomness: 0.35 },
        hard:     { depth: 2, samples: 0, weightEmpty: 1.5, weightIsolated: 2.0, weightClear: 4.0, randomness: 0.18 },
        expert:   { depth: 3, samples: 0, weightEmpty: 1.8, weightIsolated: 3.0, weightClear: 5.0, randomness: 0.08 },
        master:   { depth: 3, samples: 6, weightEmpty: 2.0, weightIsolated: 4.0, weightClear: 6.5, randomness: 0.02 },
    };

    class Bot {
        constructor(level, game) {
            this.level = level || 'normal';
            this.game = game;
            this.params = LEVEL_PARAMS[this.level] || LEVEL_PARAMS.normal;
            this.personality = this._choosePersonality();
            this.name = this._randomName();
            this.rng = new BB.Random(Date.now() ^ 0x5A827999);
        }

        _choosePersonality() {
            const list = ['aggressive', 'defensive', 'balanced', 'strategic', 'chaotic'];
            return list[Math.floor(Math.random() * list.length)];
        }

        _randomName() {
            const names = [
                'Cuby', 'Pixel', 'Tetra', 'Lumen', 'Rook', 'Mage', 'Spark',
                'Nova', 'Zento', 'Raku', 'Jade', 'Kyros', 'Miko', 'Oz', 'Rin',
            ];
            return names[Math.floor(Math.random() * names.length)];
        }

        setLevel(level) {
            this.level = level;
            this.params = LEVEL_PARAMS[level] || LEVEL_PARAMS.normal;
        }

        /**
         * 現在の盤面と手札から最善手を選択。
         */
        decide(board, hand) {
            const candidates = this._enumerateMoves(board, hand);
            if (candidates.length === 0) return null;

            // 低難易度はランダム混入率が高い
            if (this.rng.nextFloat() < this.params.randomness) {
                return candidates[this.rng.nextInt(0, candidates.length)];
            }

            let bestScore = -Infinity;
            let best = null;
            for (const cand of candidates) {
                let score = this._evaluateMove(board, hand, cand, this.params.depth);
                score += this._personalityAdjust(board, cand);
                if (score > bestScore) {
                    bestScore = score;
                    best = cand;
                }
            }
            if (best) best.score = bestScore;
            return best;
        }

        _enumerateMoves(board, hand) {
            const out = [];
            for (let i = 0; i < hand.length; i++) {
                const piece = hand[i];
                if (!piece || piece.consumed) continue;
                const placements = board.listValidPlacements(piece.shape);
                for (const pl of placements) {
                    out.push({ pieceIndex: i, x: pl.x, y: pl.y });
                }
            }
            return out;
        }

        _evaluateMove(board, hand, move, depth) {
            const piece = hand[move.pieceIndex];
            if (!piece) return -Infinity;
            const sim = board.clone();
            const result = sim.place(piece.shape, move.x, move.y, {
                colorId: piece.colorId,
                blockId: piece.id,
                time: 0,
            });
            if (!result) return -Infinity;
            const h = sim.evaluateHeuristics();
            const p = this.params;
            let score = 0;
            score += result.scoreInfo.total * p.weightClear / 10;
            score -= (64 - h.empty) * 0.2 * p.weightEmpty;
            score -= h.isolated * p.weightIsolated * 3;
            score += h.maxRow * 0.3;
            score += h.maxCol * 0.3;
            // ライン完成近傍ボーナス: 7/8 以上埋まった行の数
            for (let y = 0; y < sim.size; y++) {
                let filled = 0;
                for (let x = 0; x < sim.size; x++) {
                    if (sim.grid[y][x] !== 0) filled++;
                }
                if (filled >= 7) score += 3;
                if (filled >= 6) score += 1;
            }
            // 先読み
            if (depth > 0) {
                // 残り手札で一番スコアが良くなる先手を探索
                const remaining = hand.map((p, i) => (i === move.pieceIndex ? null : p)).filter(p => p && !p.consumed);
                if (remaining.length > 0) {
                    let bestNext = -Infinity;
                    outer:
                    for (const np of remaining) {
                        const places = sim.listValidPlacements(np.shape);
                        // サンプリング
                        const limit = Math.min(places.length, depth >= 3 ? 12 : 6);
                        for (let k = 0; k < limit; k++) {
                            const idx = Math.floor(this.rng.nextFloat() * places.length);
                            const pl = places[idx];
                            const next = { pieceIndex: -1, x: pl.x, y: pl.y };
                            const v = this._evaluateBoardAfter(sim, np, next.x, next.y, depth - 1);
                            if (v > bestNext) bestNext = v;
                            if (depth >= 3 && k > 4 && bestNext > score * 1.5) break outer;
                        }
                    }
                    if (bestNext !== -Infinity) score += bestNext * 0.45;
                }
            }
            // モンテカルロ風シミュレーション（master のみ）
            if (this.params.samples > 0) {
                let total = 0;
                for (let s = 0; s < this.params.samples; s++) {
                    total += this._randomPlayout(sim, 4);
                }
                score += (total / this.params.samples) * 0.1;
            }
            return score;
        }

        _evaluateBoardAfter(board, piece, x, y, depth) {
            const sim = board.clone();
            const r = sim.place(piece.shape, x, y, { colorId: piece.colorId, blockId: piece.id, time: 0 });
            if (!r) return -Infinity;
            const h = sim.evaluateHeuristics();
            let score = r.scoreInfo.total * 0.8 - h.isolated * 2 + h.empty * 0.3;
            if (depth > 0) {
                // 深さ 1 以降は全列挙ではなくランダム 1 サンプル
                score += this._randomPlayout(sim, depth) * 0.3;
            }
            return score;
        }

        _randomPlayout(board, steps) {
            let score = 0;
            const sim = board.clone();
            const pg = this.game && this.game.pieceGen;
            if (!pg) return 0;
            for (let step = 0; step < steps; step++) {
                const fake = pg.generateHand();
                let any = false;
                for (const piece of fake) {
                    const places = sim.listValidPlacements(piece.shape);
                    if (places.length === 0) continue;
                    const pl = places[Math.floor(Math.random() * places.length)];
                    const r = sim.place(piece.shape, pl.x, pl.y, { colorId: piece.colorId, blockId: piece.id, time: 0 });
                    if (r) { score += r.scoreInfo.total; any = true; }
                }
                if (!any) break;
            }
            return score;
        }

        _personalityAdjust(board, move) {
            const fill = board.fillRatio();
            switch (this.personality) {
                case 'aggressive':
                    return move.score ? 0 : (fill < 0.5 ? 2 : 0);
                case 'defensive':
                    return (fill > 0.6 ? 5 : 0);
                case 'chaotic':
                    return (Math.random() - 0.5) * 4;
                case 'strategic':
                    return (fill > 0.4 ? 1.5 : 0.5);
                case 'balanced':
                default:
                    return 0;
            }
        }
    }

    BB.Bot = Bot;
    BB.BOT_LEVELS = Object.keys(LEVEL_PARAMS);
})(window);
