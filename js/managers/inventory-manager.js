/* =========================================================================
 * Block Blast Mobile Ultimate — Inventory Manager
 * -------------------------------------------------------------------------
 * プレイヤー所持品（アイテム数、解禁テーマ、アップグレードLv、実績、
 * ミッション進捗、ストーリー進行、規約同意）を一括管理し、
 * LocalStorage と同期する。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    const STORAGE_KEY = 'bb_inventory_v1';

    class InventoryManager {
        constructor() {
            this.items = {};          // id -> count
            this.themes = {};         // id -> true/false (unlocked)
            this.upgrades = {};       // id -> level
            this.achievements = {};   // id -> true
            this.missions = {};       // id -> progress(0-100)
            this.story = { chapter: 1, scene: 1 };
            this.agreedTerms = false;
            this.agreedTermsAt = 0;
            this.playerName = 'Player';
            this.stats = {
                totalGames: 0,
                totalWins: 0,
                totalPlaced: 0,
                totalLines: 0,
                totalScore: 0,
                maxCombo: 0,
            };
        }

        load() {
            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                if (!raw) return;
                const data = JSON.parse(raw);
                Object.assign(this, data);
            } catch (e) {
                console.warn('Inventory load error', e);
            }
        }

        persist() {
            try {
                const d = {
                    items: this.items,
                    themes: this.themes,
                    upgrades: this.upgrades,
                    achievements: this.achievements,
                    missions: this.missions,
                    story: this.story,
                    agreedTerms: this.agreedTerms,
                    agreedTermsAt: this.agreedTermsAt,
                    playerName: this.playerName,
                    stats: this.stats,
                };
                localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
            } catch (e) {
                console.warn('Inventory persist error', e);
            }
        }

        addItem(id, count) {
            count = count || 1;
            this.items[id] = (this.items[id] || 0) + count;
            this.persist();
        }

        useItem(id) {
            if (!this.items[id] || this.items[id] <= 0) return false;
            this.items[id]--;
            this.persist();
            return true;
        }

        unlockTheme(id) {
            this.themes[id] = true;
            this.persist();
        }

        setAgreedTerms(v) {
            this.agreedTerms = !!v;
            this.agreedTermsAt = v ? Date.now() : 0;
            this.persist();
        }

        completeAchievement(id) {
            if (this.achievements[id]) return false;
            this.achievements[id] = true;
            this.persist();
            return true;
        }

        setStoryProgress(chapter, scene) {
            if (chapter > this.story.chapter || (chapter === this.story.chapter && scene > this.story.scene)) {
                this.story = { chapter, scene };
                this.persist();
            }
        }

        recordGame(info) {
            this.stats.totalGames++;
            if (info.win) this.stats.totalWins++;
            this.stats.totalPlaced += info.placed || 0;
            this.stats.totalLines += info.lines || 0;
            this.stats.totalScore += info.score || 0;
            if ((info.combo || 0) > this.stats.maxCombo) this.stats.maxCombo = info.combo;
            this.persist();
        }
    }

    BB.InventoryManager = InventoryManager;
})(window);
