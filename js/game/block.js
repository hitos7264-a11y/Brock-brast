/* =========================================================================
 * Block Blast Mobile Ultimate — Block Instance
 * -------------------------------------------------------------------------
 * 盤面上や手札内で流動的に使われる単体ブロック（セル）インスタンス。
 * 主に物理系の自由落下・衝突用のアニメーションオブジェクトとして利用。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class Block {
        constructor(opts) {
            opts = opts || {};
            this.x = opts.x || 0;
            this.y = opts.y || 0;
            this.vx = opts.vx || 0;
            this.vy = opts.vy || 0;
            this.size = opts.size || 48;
            this.colorId = opts.colorId || 1;
            this.alpha = 1.0;
            this.rotation = opts.rotation || 0;
            this.vr = opts.vr || 0;
            this.lifetime = opts.lifetime || 0;
            this.maxLifetime = opts.lifetime || 1.0;
            this.gravity = opts.gravity != null ? opts.gravity : 1200;
            this.drag = opts.drag || 0.0;
            this.dead = false;
        }

        update(dt) {
            this.vy += this.gravity * dt;
            this.vx *= (1 - this.drag * dt);
            this.x += this.vx * dt;
            this.y += this.vy * dt;
            this.rotation += this.vr * dt;
            this.lifetime -= dt;
            if (this.lifetime <= 0) {
                this.dead = true;
                this.alpha = 0;
            } else {
                this.alpha = Math.min(1, this.lifetime / (this.maxLifetime * 0.8));
            }
        }
    }

    BB.Block = Block;
})(window);
