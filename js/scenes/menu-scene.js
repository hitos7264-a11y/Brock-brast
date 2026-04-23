/* =========================================================================
 * Block Blast Mobile Ultimate — Main Menu Scene
 * -------------------------------------------------------------------------
 * ゲームメインメニュー。
 *   - クラシック / ストーリー / ボット対戦 / タイムアタック / エンドレス / パズル
 *   - サブメニュー: ショップ、実績、ミッション、設定、コラボ、利用規約
 *   - プロフィール: 現在のレベル、所持ゴールド / ジェム、日替わりデイリー
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class MenuScene extends BB.BaseScene {
        constructor(el, app) {
            super('menu', el);
            this.app = app;
            this._build();
        }

        _build() {
            this.el.innerHTML = `
                <header class="menu-header">
                    <div class="menu-profile">
                        <div class="avatar" id="menu-avatar">BB</div>
                        <div class="profile-meta">
                            <div class="profile-name" data-menu="name">Player</div>
                            <div class="profile-level">
                                <span class="level-tag" data-menu="level">Lv.1</span>
                                <div class="exp-bar"><div class="exp-fill" data-menu="exp"></div></div>
                            </div>
                        </div>
                    </div>
                    <div class="menu-wallet">
                        <span class="wallet-chip wallet-gold">
                            <i class="chip-icon">G</i>
                            <span data-menu="gold">0</span>
                        </span>
                        <span class="wallet-chip wallet-gem">
                            <i class="chip-icon">♦</i>
                            <span data-menu="gems">0</span>
                        </span>
                        <button class="wallet-plus" data-action="shop">+</button>
                    </div>
                </header>

                <section class="menu-hero">
                    <h2 class="menu-hero-title">今日のおすすめ</h2>
                    <div class="menu-hero-card" data-action="daily">
                        <div class="daily-emblem">★</div>
                        <div class="daily-info">
                            <div class="daily-label">デイリーチャレンジ</div>
                            <div class="daily-reward">クリア報酬: <strong>+50 💎 + レア素材</strong></div>
                        </div>
                        <button class="daily-go-btn">▶ PLAY</button>
                    </div>
                </section>

                <section class="menu-modes">
                    <h2 class="menu-section-title">ゲームモード</h2>
                    <div class="mode-grid">
                        <button class="mode-card mode-classic" data-mode="classic">
                            <div class="mode-icon">🟦</div>
                            <div class="mode-name">クラシック</div>
                            <div class="mode-desc">定番のエンドレスブロック配置</div>
                        </button>
                        <button class="mode-card mode-story" data-mode="story">
                            <div class="mode-icon">📖</div>
                            <div class="mode-name">ストーリー</div>
                            <div class="mode-desc">全 12 章のアドベンチャー</div>
                        </button>
                        <button class="mode-card mode-bot" data-mode="bot">
                            <div class="mode-icon">🤖</div>
                            <div class="mode-name">AIボット対戦</div>
                            <div class="mode-desc">15 体のキャラと勝負</div>
                        </button>
                        <button class="mode-card mode-time" data-mode="time">
                            <div class="mode-icon">⏱</div>
                            <div class="mode-name">タイムアタック</div>
                            <div class="mode-desc">2分間でハイスコアを狙え</div>
                        </button>
                        <button class="mode-card mode-endless" data-mode="endless">
                            <div class="mode-icon">♾</div>
                            <div class="mode-name">エンドレス</div>
                            <div class="mode-desc">難易度が徐々に上昇</div>
                        </button>
                        <button class="mode-card mode-puzzle" data-mode="puzzle">
                            <div class="mode-icon">🧩</div>
                            <div class="mode-name">パズル</div>
                            <div class="mode-desc">200 問以上の難問集</div>
                        </button>
                    </div>
                </section>

                <section class="menu-sub">
                    <h2 class="menu-section-title">その他</h2>
                    <div class="sub-grid">
                        <button class="sub-card" data-action="shop">🛒<span>ショップ</span></button>
                        <button class="sub-card" data-action="upgrades">⚙<span>アップグレード</span></button>
                        <button class="sub-card" data-action="items">🎒<span>アイテム</span></button>
                        <button class="sub-card" data-action="achievements">🏆<span>実績</span></button>
                        <button class="sub-card" data-action="missions">📋<span>ミッション</span></button>
                        <button class="sub-card" data-action="collab">🤝<span>コラボ</span></button>
                        <button class="sub-card" data-action="settings">🔧<span>設定</span></button>
                        <button class="sub-card" data-action="terms">📜<span>規約/プライバシー</span></button>
                    </div>
                </section>

                <footer class="menu-footer">
                    <button class="menu-back" data-action="title">← タイトル</button>
                    <div class="menu-build">Block Blast Mobile Ultimate • Build 20260423</div>
                </footer>
            `;

            this.el.querySelectorAll('[data-mode]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const mode = btn.getAttribute('data-mode');
                    this._startMode(mode);
                });
            });
            this.el.querySelector('[data-action="title"]').addEventListener('click', () => this._sm.go('title'));
            this.el.querySelector('[data-action="shop"]').addEventListener('click', () => this._sm.go('shop'));
            this.el.querySelector('[data-action="upgrades"]').addEventListener('click', () => this._sm.go('upgrades'));
            this.el.querySelector('[data-action="items"]').addEventListener('click', () => this._sm.go('items'));
            this.el.querySelector('[data-action="achievements"]').addEventListener('click', () => this._sm.go('achievements'));
            this.el.querySelector('[data-action="missions"]').addEventListener('click', () => this._sm.go('missions'));
            this.el.querySelector('[data-action="collab"]').addEventListener('click', () => this._sm.go('collab'));
            this.el.querySelector('[data-action="settings"]').addEventListener('click', () => this._sm.go('settings'));
            this.el.querySelector('[data-action="terms"]').addEventListener('click', () => this._sm.go('terms'));
            this.el.querySelector('[data-action="daily"]').addEventListener('click', () => this._startDaily());
        }

        _startMode(mode) {
            if (mode === 'story') {
                this._sm.go('story');
                return;
            }
            if (mode === 'bot') {
                this._sm.go('botselect');
                return;
            }
            this._sm.go('game', { mode });
        }

        _startDaily() {
            this._sm.go('game', { mode: 'classic', daily: true });
        }

        enter() {
            this._update();
        }

        _update() {
            const s = this.app.game.scoring;
            this.el.querySelector('[data-menu="gold"]').textContent = s.gold;
            this.el.querySelector('[data-menu="gems"]').textContent = s.gems;
            this.el.querySelector('[data-menu="level"]').textContent = 'Lv.' + s.level;
            const ex = s.expToNext();
            this.el.querySelector('[data-menu="exp"]').style.width = (ex.ratio * 100).toFixed(1) + '%';
        }
    }

    BB.MenuScene = MenuScene;
})(window);
