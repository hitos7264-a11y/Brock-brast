/* =========================================================================
 * Menu UI — メインメニュー、モード選択、ナビゲーション
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class MenuUI {
        constructor(screenMgr, audio, state) {
            this.screenMgr = screenMgr;
            this.audio = audio;
            this.state = state;
            this._bindAll();
        }

        _bindAll() {
            const click = (selector, fn) => {
                const el = typeof selector === 'string' ? document.querySelector(selector) : selector;
                if (el) el.addEventListener('click', (e) => {
                    if (this.audio && this.audio.seButton) this.audio.seButton();
                    fn(e);
                });
            };

            // モード選択
            document.querySelectorAll('[data-mode]').forEach(btn => {
                click(btn, () => this._enterMode(btn.dataset.mode));
            });

            // ナビゲーション
            document.querySelectorAll('[data-goto]').forEach(btn => {
                click(btn, () => this.screenMgr.show(btn.dataset.goto));
            });

            // 戻るボタン
            document.querySelectorAll('[data-back]').forEach(btn => {
                click(btn, () => this.screenMgr.back());
            });

            // メインメニューのボタン
            const bind = (id, fn) => click('#' + id, fn);
            bind('menu-classic-btn', () => this._enterMode('classic'));
            bind('menu-story-btn', () => this.screenMgr.show('story-screen'));
            bind('menu-bot-btn', () => this.screenMgr.show('botselect-screen'));
            bind('menu-endless-btn', () => this._enterMode('endless'));
            bind('menu-time-btn', () => this._enterMode('time'));
            bind('menu-settings-btn', () => this.screenMgr.show('settings-screen'));
            bind('menu-shop-btn', () => this.screenMgr.show('shop-screen'));
            bind('menu-items-btn', () => this.screenMgr.show('items-screen'));
            bind('menu-upgrades-btn', () => this.screenMgr.show('upgrades-screen'));
            bind('menu-achievements-btn', () => this.screenMgr.show('achievements-screen'));
            bind('menu-missions-btn', () => this.screenMgr.show('missions-screen'));
            bind('menu-collab-btn', () => this.screenMgr.show('collab-screen'));
            bind('menu-credits-btn', () => this.screenMgr.show('credits-screen'));
            bind('menu-terms-btn', () => this.screenMgr.show('terms-screen'));
        }

        _enterMode(mode) {
            if (!BB.App) { console.warn('App not initialized'); return; }
            if (mode === 'bot') {
                const botScreenId = document.getElementById('botselect-screen')
                    ? 'botselect-screen'
                    : (document.getElementById('bot-select-screen') ? 'bot-select-screen' : null);
                if (botScreenId) {
                    this.screenMgr.show(botScreenId);
                    return;
                }
            }
            BB.App.startGame(mode);
        }
    }

    BB.MenuUI = MenuUI;
})(window);
