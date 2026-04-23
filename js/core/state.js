/**
 * Block Blast Ultimate - Global State Manager
 * ゲーム全体の状態管理
 */

const BB_STATE = {
    // Current screen
    currentScreen: 'loading-screen',
    previousScreen: null,
    
    // Player profile
    player: {
        id: null,
        name: 'プレイヤー',
        level: 1,
        xp: 0,
        xpToNext: 100,
        coins: 500,
        gems: 50,
        energy: 5,
        energyMax: 5,
        lastEnergyTime: Date.now(),
        vip: false,
        vipExpiry: null,
        avatar: 0,
        createdAt: Date.now()
    },
    
    // Game session
    game: {
        mode: null,
        active: false,
        paused: false,
        score: 0,
        highScore: 0,
        combo: 0,
        maxCombo: 0,
        linesCleared: 0,
        blocksPlaced: 0,
        level: 1,
        levelProgress: 0,
        levelTarget: 1000,
        startTime: 0,
        lastActionTime: 0,
        board: null,
        tray: [null, null, null],
        activeItems: []
    },
    
    // Settings
    settings: {},
    
    // Inventory
    inventory: {
        items: {},
        consumed: {},
        totalBought: 0
    },
    
    // Upgrades
    upgrades: {
        score_boost: 0,
        combo_boost: 0,
        item_capacity: 0,
        coin_multiplier: 0,
        xp_multiplier: 0,
        energy_max: 0,
        revive_cost: 0,
        special_unlock: 0,
        block_preview: 0,
        undo_enabled: 0,
        ghost_mode: 0,
        lucky_draw: 0
    },
    
    // Achievements
    achievements: {
        unlocked: [],
        progress: {}
    },
    
    // Missions
    missions: {
        daily: [],
        weekly: [],
        lastReset: Date.now()
    },
    
    // Story progress
    story: {
        currentChapter: 1,
        completedChapters: [],
        chapterStars: {},
        currentScene: 0,
        storyFlags: {}
    },
    
    // Statistics
    stats: {
        totalScore: 0,
        totalGames: 0,
        totalWins: 0,
        totalLosses: 0,
        totalLinesCleared: 0,
        totalBlocksPlaced: 0,
        totalComboMax: 0,
        totalPlayTime: 0,
        totalCoinsEarned: 0,
        totalGemsEarned: 0,
        gamesByMode: {},
        bestScoreByMode: {}
    },
    
    // Bot battle
    botBattle: {
        active: false,
        difficulty: 'normal',
        botHp: 100,
        userHp: 100,
        botScore: 0,
        userScore: 0,
        botBoard: null,
        attackPending: null
    },
    
    // Audio state
    audio: {
        context: null,
        currentBgm: null,
        initialized: false,
        muted: false
    },
    
    // Canvas/Renderer
    canvas: {
        dpr: 1,
        boardSize: 420,
        blockSize: 52
    },
    
    // FPS tracking
    fps: {
        current: 60,
        avg: 60,
        samples: [],
        lastTime: 0
    },
    
    // Unlocks
    unlocks: {
        modes: ['classic'],
        themes: ['dark', 'light'],
        blockStyles: ['classic', 'gradient'],
        chapters: [1]
    },
    
    // Notifications
    pendingAchievements: [],
    pendingRewards: []
};

// State helper functions
const BB_StateHelper = {
    save() {
        try {
            localStorage.setItem(BB_CONSTANTS.STORAGE.STATE, JSON.stringify({
                player: BB_STATE.player,
                upgrades: BB_STATE.upgrades,
                story: BB_STATE.story,
                achievements: BB_STATE.achievements,
                stats: BB_STATE.stats,
                inventory: BB_STATE.inventory,
                unlocks: BB_STATE.unlocks,
                missions: BB_STATE.missions,
                highScores: BB_STATE.stats.bestScoreByMode
            }));
        } catch (e) {
            console.error('State save failed:', e);
        }
    },
    
    load() {
        try {
            const data = localStorage.getItem(BB_CONSTANTS.STORAGE.STATE);
            if (data) {
                const parsed = JSON.parse(data);
                if (parsed.player) Object.assign(BB_STATE.player, parsed.player);
                if (parsed.upgrades) Object.assign(BB_STATE.upgrades, parsed.upgrades);
                if (parsed.story) Object.assign(BB_STATE.story, parsed.story);
                if (parsed.achievements) Object.assign(BB_STATE.achievements, parsed.achievements);
                if (parsed.stats) Object.assign(BB_STATE.stats, parsed.stats);
                if (parsed.inventory) Object.assign(BB_STATE.inventory, parsed.inventory);
                if (parsed.unlocks) Object.assign(BB_STATE.unlocks, parsed.unlocks);
                if (parsed.missions) Object.assign(BB_STATE.missions, parsed.missions);
                return true;
            }
        } catch (e) {
            console.error('State load failed:', e);
        }
        return false;
    },
    
    reset() {
        localStorage.removeItem(BB_CONSTANTS.STORAGE.STATE);
        localStorage.removeItem(BB_CONSTANTS.STORAGE.SETTINGS);
        location.reload();
    },
    
    exportData() {
        return btoa(JSON.stringify({
            version: BB_CONFIG.version,
            date: new Date().toISOString(),
            state: {
                player: BB_STATE.player,
                upgrades: BB_STATE.upgrades,
                story: BB_STATE.story,
                stats: BB_STATE.stats,
                inventory: BB_STATE.inventory,
                unlocks: BB_STATE.unlocks
            }
        }));
    },
    
    importData(dataStr) {
        try {
            const parsed = JSON.parse(atob(dataStr));
            if (parsed.state) {
                Object.assign(BB_STATE.player, parsed.state.player || {});
                Object.assign(BB_STATE.upgrades, parsed.state.upgrades || {});
                Object.assign(BB_STATE.story, parsed.state.story || {});
                Object.assign(BB_STATE.stats, parsed.state.stats || {});
                Object.assign(BB_STATE.inventory, parsed.state.inventory || {});
                Object.assign(BB_STATE.unlocks, parsed.state.unlocks || {});
                this.save();
                return true;
            }
        } catch (e) {
            console.error('Import failed:', e);
        }
        return false;
    },
    
    generatePlayerId() {
        const chars = '0123456789ABCDEF';
        let id = 'BB-';
        for (let g = 0; g < 3; g++) {
            for (let i = 0; i < 4; i++) {
                id += chars[Math.floor(Math.random() * chars.length)];
            }
            if (g < 2) id += '-';
        }
        return id;
    }
};
