/* =========================================================================
 * Block Blast Mobile Ultimate — Piece Generator
 * -------------------------------------------------------------------------
 * 3ピースの「手札」を生成する。以下の戦略を内蔵:
 *  1. フルランダム
 *  2. バランス（小／中／大 をバランス良く）
 *  3. コンフォート（現在盤面にフィットしやすいピースを選ぶ）
 *  4. アグレッシブ（大きめのピースを多く出す）
 *  5. チャレンジ（難しい形状を多用する）
 *  6. ストーリー固定（章ごとに決められたシーケンス）
 * ========================================================================= */
(function (global) {
    'use strict';

    const BB = global.BB || (global.BB = {});

    class PieceGenerator {
        constructor(blockData, rng) {
            this.blocks = blockData || (global.BB.BLOCKS_DATA || []);
            this.rng = rng || new BB.Random(Date.now());
            this.strategy = 'balanced';
            this.storyQueue = [];
            this.handSize = 3;
            this.difficultyMultiplier = 1.0;
        }

        setStrategy(name) {
            this.strategy = name;
        }

        setDifficulty(mul) {
            this.difficultyMultiplier = mul;
        }

        setStoryQueue(q) {
            this.storyQueue = (q || []).slice();
        }

        _weightFor(block, mode) {
            const size = block.cells.length;
            let w = 1;
            switch (mode) {
                case 'aggressive':
                    w = size >= 4 ? 3 : size >= 2 ? 1.5 : 0.5;
                    break;
                case 'comfort':
                    w = size >= 5 ? 0.4 : 1.2;
                    break;
                case 'challenge':
                    w = size >= 4 ? 2 : 0.7;
                    if (block.tag === 'awkward') w *= 2;
                    break;
                case 'balanced':
                default:
                    if (size <= 2) w = 1.1;
                    else if (size <= 4) w = 1.3;
                    else w = 0.9;
                    break;
            }
            return w * (block.weight || 1);
        }

        _pickOne(mode) {
            if (this.storyQueue.length > 0) {
                const id = this.storyQueue.shift();
                const bd = this.blocks.find(b => b.id === id);
                if (bd) return bd;
            }
            const weights = this.blocks.map(b => this._weightFor(b, mode));
            const total = weights.reduce((a, b) => a + b, 0);
            let r = this.rng.nextFloat() * total;
            for (let i = 0; i < this.blocks.length; i++) {
                r -= weights[i];
                if (r <= 0) return this.blocks[i];
            }
            return this.blocks[this.blocks.length - 1];
        }

        _rotateShape(shape) {
            // 90°回転（時計回り） — 必要に応じて使用
            const rotated = shape.cells.map(c => ({ dx: -c.dy, dy: c.dx, special: c.special }));
            // 正規化（最小を 0 に揃える）
            let minX = Infinity, minY = Infinity;
            rotated.forEach(c => {
                if (c.dx < minX) minX = c.dx;
                if (c.dy < minY) minY = c.dy;
            });
            rotated.forEach(c => { c.dx -= minX; c.dy -= minY; });
            return { id: shape.id, name: shape.name, cells: rotated };
        }

        _instanceOf(block, colorId) {
            return {
                id: block.id,
                name: block.name,
                shape: { id: block.id, name: block.name, cells: block.cells.map(c => ({ ...c })) },
                colorId: colorId,
                consumed: false,
                rarity: block.rarity || 'common',
                size: block.cells.length,
            };
        }

        generateHand(colorPool) {
            const mode = this.strategy;
            const hand = [];
            const colors = colorPool || [1, 2, 3, 4, 5, 6, 7];
            for (let i = 0; i < this.handSize; i++) {
                const bd = this._pickOne(mode);
                const color = colors[this.rng.nextInt(0, colors.length)];
                hand.push(this._instanceOf(bd, color));
            }
            return hand;
        }

        /**
         * 盤面にフィットしやすい手を特別に生成する（コンフォート系）。
         */
        generateComfortHand(board, colorPool) {
            const colors = colorPool || [1, 2, 3, 4, 5, 6, 7];
            const hand = [];
            let attempts = 0;
            while (hand.length < this.handSize && attempts < 50) {
                attempts++;
                const bd = this._pickOne('comfort');
                // 盤面に配置可能でないなら再抽選
                if (!board.hasAnyPlacement({ cells: bd.cells })) continue;
                const color = colors[this.rng.nextInt(0, colors.length)];
                hand.push(this._instanceOf(bd, color));
            }
            if (hand.length < this.handSize) {
                // 保険: 1x1 や小さな形で埋める
                while (hand.length < this.handSize) {
                    const small = this.blocks.find(b => b.cells.length === 1) || this.blocks[0];
                    const color = colors[this.rng.nextInt(0, colors.length)];
                    hand.push(this._instanceOf(small, color));
                }
            }
            return hand;
        }
    }

    BB.PieceGenerator = PieceGenerator;
})(window);
