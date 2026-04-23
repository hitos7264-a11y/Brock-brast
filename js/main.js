/* =========================================================================
 * Block Blast Mobile Ultimate — Main Entry Point
 * -------------------------------------------------------------------------
 * 全サブシステムを初期化し、シーン遷移とゲームライフサイクルを結合する。
 *
 * 初期化フロー:
 *   1. ストレージ、オーディオ、各データのロード
 *   2. Scoring、Game、PieceGenerator、各 System を接続
 *   3. UI サブシステム（Screen / Modal / Toast / Title / Menu / Game / ...）生成
 *   4. 利用規約が未承諾なら同意ダイアログ表示
 *   5. タイトル画面へ遷移、ゲームループ起動
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class App {
        constructor() {
            this.storage = null;
            this.audio = null;
            this.scoring = null;
            this.game = null;
            this.screenMgr = null;
            this.modal = null;
            this.toast = null;
            this.titleUI = null;
            this.menuUI = null;
            this.gameUI = null;
            this.settingsUI = null;
            this.storyUI = null;
            this.itemsUI = null;
            this.upgradeUI = null;
            this.shopUI = null;
            this.collabUI = null;
            this.botBattleUI = null;
            this.termsUI = null;
            this.loadingUI = null;
            this.loop = null;
            this.currencySystem = null;
            this.itemSystem = null;
            this.upgradeSystem = null;
            this.achievementSystem = null;
            this.missionSystem = null;
            this.shopSystem = null;
            this.collabSystem = null;
            this.levelSystem = null;
            this.gesture = null;
            this.ready = false;
        }

        async init() {
            // Storage
            this.storage = BB.Storage ? new BB.Storage('bb-ultimate') : null;

            // Loading screen
            this.loadingUI = BB.LoadingUI ? new BB.LoadingUI() : null;
            if (this.loadingUI) this.loadingUI.startTipRotation();

            // Audio
            this.audio = BB.AudioEngine ? new BB.AudioEngine() : null;
            if (this.audio) this.audio.init();

            // Scoring + Game
            this.scoring = BB.Scoring ? new BB.Scoring() : null;
            if (this.scoring && this.storage) this.scoring.deserialize(this.storage.load('scoring', null));
            this.game = BB.GameManager ? new BB.GameManager() : null;
            if (this.game && this.scoring) this.game.scoring = this.scoring;

            // Systems
            this.currencySystem = this.scoring && BB.CurrencySystem ? new BB.CurrencySystem(this.scoring) : null;
            this.itemSystem = BB.ItemSystem ? new BB.ItemSystem(this.game, this.storage, this.scoring) : null;
            this.upgradeSystem = BB.UpgradeSystem ? new BB.UpgradeSystem(this.scoring, this.storage) : null;
            this.achievementSystem = BB.AchievementSystem ? new BB.AchievementSystem(this.storage, this.scoring) : null;
            this.missionSystem = BB.MissionSystem ? new BB.MissionSystem(this.storage, this.scoring) : null;
            this.shopSystem = BB.ShopSystem ? new BB.ShopSystem(this.scoring, this.itemSystem, this.storage) : null;
            this.collabSystem = BB.CollabSystem ? new BB.CollabSystem(this.storage, this.itemSystem) : null;
            this.levelSystem = BB.LevelSystem ? new BB.LevelSystem(this.scoring) : null;

            // UI
            this.screenMgr = BB.ScreenManager ? new BB.ScreenManager() : null;
            this.modal = BB.ModalManager ? new BB.ModalManager() : null;
            this.toast = BB.ToastManager ? new BB.ToastManager() : null;

            // Progress simulation
            if (this.loadingUI) await this.loadingUI.runIntro();

            // UI screens
            this.titleUI = BB.TitleUI && this.screenMgr ? new BB.TitleUI(this.screenMgr, this.audio) : null;
            this.menuUI = BB.MenuUI && this.screenMgr ? new BB.MenuUI(this.screenMgr, this.audio, this) : null;
            this.settingsUI = BB.SettingsUI ? new BB.SettingsUI(this.storage, this.audio, null, this.game) : null;
            this.storyUI = BB.StoryUI ? new BB.StoryUI(this.screenMgr, this.storage) : null;
            this.itemsUI = BB.ItemsUI ? new BB.ItemsUI(this.itemSystem, this.toast) : null;
            this.upgradeUI = BB.UpgradeUI ? new BB.UpgradeUI(this.upgradeSystem, this.toast) : null;
            this.shopUI = BB.ShopUI ? new BB.ShopUI(this.shopSystem, this.modal, this.toast) : null;
            this.collabUI = BB.CollabUI ? new BB.CollabUI(this.collabSystem, this.toast) : null;
            this.botBattleUI = BB.BotBattleUI ? new BB.BotBattleUI(this.screenMgr) : null;
            this.termsUI = BB.TermsUI ? new BB.TermsUI(this.storage, this.modal) : null;
            this.gameUI = BB.GameUI ? new BB.GameUI({
                game: this.game, audio: this.audio, screenMgr: this.screenMgr,
                modal: this.modal, toast: this.toast,
            }) : null;

            // Gesture
            this.gesture = BB.GestureManager ? new BB.GestureManager({}) : null;
            if (this.gesture) {
                this.gesture.on('shake', () => {
                    if (this.game && this.game.state === 'playing') {
                        this.game._refillHand();
                        this.game.emit('handUpdated', { hand: this.game.hand });
                        this.toast && this.toast.info('手札をシャッフルしました');
                    }
                });
            }

            // Game loop
            this.loop = BB.GameLoop ? new BB.GameLoop() : null;
            if (this.loop) {
                this.loop.addUpdate((dt) => this.game && this.game.tick(dt));
                this.loop.addUpdate(() => {
                    const fps = document.getElementById('fps-display');
                    if (fps && fps.style.display !== 'none') {
                        fps.textContent = 'FPS: ' + Math.round(this.loop.fps);
                    }
                });
                this.loop.start();
            }

            // Save scoring on gameover
            if (this.game && this.scoring) {
                this.game.on('gameover', () => {
                    if (this.storage) this.storage.save('scoring', this.scoring.serialize());
                });
                this.game.on('placed', (e) => {
                    if (this.achievementSystem) {
                        this.achievementSystem.report('score', this.scoring.score);
                        this.achievementSystem.report('placed', 1);
                        this.achievementSystem.report('clears', e.result.clearedLines.length + e.result.clearedColumns.length);
                        this.achievementSystem.report('combo', this.scoring.combo);
                    }
                    if (this.missionSystem) {
                        this.missionSystem.report('score', e.gained || 0);
                        this.missionSystem.report('placed', 1);
                        this.missionSystem.report('clears', e.result.clearedLines.length + e.result.clearedColumns.length);
                    }
                });
            }

            // Hide loading & show title / consent
            setTimeout(() => {
                const loading = document.getElementById('loading-screen');
                if (loading) loading.classList.remove('active');
                if (this.termsUI && !this.termsUI.hasConsented()) {
                    this.screenMgr.show('title-screen');
                    setTimeout(() => this.termsUI.showConsentDialog(), 600);
                } else {
                    this.screenMgr.show('title-screen');
                }
            }, 400);

            // Auto pause on visibility change
            document.addEventListener('visibilitychange', () => {
                if (document.hidden && this.settingsUI && this.settingsUI.get('autoPauseOnBlur')) {
                    if (this.game && this.game.state === 'playing') this.game.pause();
                }
            });

            this.ready = true;
        }

        startGame(mode, options) {
            options = options || {};
            if (!this.game) return;
            const modeAliases = {
                timeattack: 'time',
            };
            mode = modeAliases[mode] || mode;
            this.screenMgr && this.screenMgr.show('game-screen');
            setTimeout(() => this.game.start(mode, options), 60);
        }
    }

    BB.App = new App();

    document.addEventListener('DOMContentLoaded', () => {
        BB.App.init().catch(err => console.error('Init error', err));
    });
})(window);
