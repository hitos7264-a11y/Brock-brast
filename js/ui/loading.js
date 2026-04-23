/* =========================================================================
 * Loading — 初期ローディング進行とヒント表示
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class LoadingUI {
        constructor() {
            this.progressEl = document.getElementById('loading-progress');
            this.textEl = document.getElementById('loading-text');
            this.percentEl = document.getElementById('loading-percent');
            this.tipEl = document.getElementById('loading-tip');
            this.progress = 0;
            this.tips = (BB.TIPS_DATA || ['ラインを同時消しでボーナス！', '長押しでヒント表示']);
            this._tipTimer = null;
        }

        set(value, text) {
            this.progress = Math.max(0, Math.min(1, value));
            if (this.progressEl) this.progressEl.style.width = (this.progress * 100).toFixed(1) + '%';
            if (this.percentEl) this.percentEl.textContent = Math.round(this.progress * 100) + '%';
            if (text && this.textEl) this.textEl.textContent = text;
        }

        startTipRotation() {
            if (!this.tipEl) return;
            let i = 0;
            this._tipTimer = setInterval(() => {
                i = (i + 1) % this.tips.length;
                this.tipEl.textContent = '💡 ' + this.tips[i];
            }, 2800);
        }

        stopTipRotation() {
            if (this._tipTimer) { clearInterval(this._tipTimer); this._tipTimer = null; }
        }

        async runIntro(stepCallback) {
            const stages = [
                { p: 0.1, t: '初期化中...' },
                { p: 0.25, t: 'アセット読み込み...' },
                { p: 0.4, t: 'ブロックデータ準備...' },
                { p: 0.55, t: 'レンダラー初期化...' },
                { p: 0.7, t: '物理エンジン始動...' },
                { p: 0.85, t: 'ストーリーデータ読み込み...' },
                { p: 1.0, t: '準備完了！' },
            ];
            for (const s of stages) {
                this.set(s.p, s.t);
                if (stepCallback) await stepCallback(s);
                await new Promise(r => setTimeout(r, 260));
            }
        }
    }

    BB.LoadingUI = LoadingUI;
})(window);
