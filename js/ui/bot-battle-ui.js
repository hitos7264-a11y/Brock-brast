/* =========================================================================
 * Bot Battle UI — ボット対戦: ボット選択 → 対戦開始
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class BotBattleUI {
        constructor(screenMgr) {
            this.screenMgr = screenMgr;
            this.listEl = document.getElementById('bot-select-list');
            this.difficultyEls = document.querySelectorAll('[data-bot-difficulty]');
            this.startBtn = document.getElementById('bot-start-btn');
            this.selectedDifficulty = 'normal';
            this.selectedBotId = null;
            this.bots = BB.BOT_DATA || [];
            this._bind();
            this.render();
        }

        _bind() {
            this.difficultyEls.forEach(el => {
                el.addEventListener('click', () => {
                    this.selectedDifficulty = el.dataset.botDifficulty;
                    this.difficultyEls.forEach(c => c.classList.toggle('active', c === el));
                    this.render();
                });
            });
            if (this.startBtn) {
                this.startBtn.addEventListener('click', () => this._start());
            }
        }

        render() {
            if (!this.listEl) return;
            this.listEl.innerHTML = '';
            this.bots.forEach(b => {
                const el = document.createElement('div');
                el.className = 'bot-card' + (this.selectedBotId === b.id ? ' selected' : '');
                el.innerHTML = `
                  <div class="bot-avatar">${b.emoji || '🤖'}</div>
                  <div class="bot-name">${b.name}</div>
                  <div class="bot-title">${b.title || ''}</div>
                  <div class="bot-desc">${b.description || ''}</div>
                  <div class="bot-personality">個性: ${b.personality || ''}</div>
                  <div class="bot-rating">難易度: ${'⭐'.repeat(b.rating || 3)}</div>
                `;
                el.addEventListener('click', () => {
                    this.selectedBotId = b.id;
                    this.render();
                });
                this.listEl.appendChild(el);
            });
        }

        _start() {
            BB.App && BB.App.startGame('bot', {
                botLevel: this.selectedDifficulty,
                botId: this.selectedBotId,
            });
        }
    }

    BB.BotBattleUI = BotBattleUI;
})(window);
