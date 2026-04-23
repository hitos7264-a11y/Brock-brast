/* =========================================================================
 * Block Blast Mobile Ultimate — Bot Strategies
 * -------------------------------------------------------------------------
 * Bot クラスに組み込むプラグイン型戦略ライブラリ。
 * 各戦略は「目標関数」を提供し、Bot._evaluateMove の補正を行う。
 * 将来的にユーザーが「カスタムボット」を作成する画面から読み込まれる。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    const STRATEGIES = {
        'line-hunter': {
            name: 'Line Hunter',
            description: '毎ターン、可能な限りラインを消す方向にプレイ',
            bias(ctx) {
                const { result } = ctx;
                return (result.clearedLines.length + result.clearedColumns.length) * 20;
            },
        },
        'space-keeper': {
            name: 'Space Keeper',
            description: '空きスペースをなるべく広く保つ',
            bias(ctx) {
                return ctx.heur.empty * 0.6;
            },
        },
        'corner-packer': {
            name: 'Corner Packer',
            description: '角から詰めてプレイ',
            bias(ctx) {
                // 中央から遠いほど加点
                const cx = ctx.board.size / 2 - 0.5;
                const cy = ctx.board.size / 2 - 0.5;
                const d = Math.hypot(ctx.move.x - cx, ctx.move.y - cy);
                return d * 1.2;
            },
        },
        'combo-builder': {
            name: 'Combo Builder',
            description: 'コンボ連鎖を優先',
            bias(ctx) {
                return ctx.result.comboCounter * 7;
            },
        },
        'chaotic-genius': {
            name: 'Chaotic Genius',
            description: '乱数要素が強く、時折とんでもない手を指す',
            bias(ctx) {
                return (Math.random() - 0.5) * 15;
            },
        },
        'isolation-averse': {
            name: 'Isolation Averse',
            description: '孤立セルを極度に嫌う',
            bias(ctx) {
                return -ctx.heur.isolated * 6;
            },
        },
        'aggressive-speed': {
            name: 'Aggressive Speed',
            description: '大型ピースを優先的に配置',
            bias(ctx) {
                const size = ctx.piece && ctx.piece.shape ? ctx.piece.shape.cells.length : 0;
                return size * 0.8;
            },
        },
    };

    BB.BOT_STRATEGIES = STRATEGIES;
})(window);
