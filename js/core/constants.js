/**
 * Block Blast Ultimate - Constants
 * ゲーム全体で使用する定数定義
 */

const BB_CONSTANTS = {
    // Board
    BOARD_SIZE: 8,
    BOARD_ROWS: 8,
    BOARD_COLS: 8,
    
    // Block sizes
    BLOCK_RESOLUTION_LOW: 32,
    BLOCK_RESOLUTION_MED: 64,
    BLOCK_RESOLUTION_HIGH: 128,
    BLOCK_RESOLUTION_ULTRA: 256,
    
    // Game Modes
    MODES: {
        CLASSIC: 'classic',
        STORY: 'story',
        BOT: 'bot',
        ENDLESS: 'endless',
        TIMEATTACK: 'timeattack',
        PUZZLE: 'puzzle'
    },
    
    // Scoring
    SCORE_BLOCK_PLACE: 10,
    SCORE_LINE_CLEAR: 100,
    SCORE_DOUBLE_CLEAR: 300,
    SCORE_TRIPLE_CLEAR: 600,
    SCORE_QUAD_CLEAR: 1000,
    SCORE_COMBO_MULTIPLIER: 1.5,
    
    // Combo
    COMBO_TIMEOUT: 5000, // ms
    COMBO_TIERS: [
        { threshold: 2, label: 'NICE!', color: '#22c55e' },
        { threshold: 3, label: 'GREAT!', color: '#3b82f6' },
        { threshold: 5, label: 'AMAZING!', color: '#a855f7' },
        { threshold: 7, label: 'INCREDIBLE!', color: '#ec4899' },
        { threshold: 10, label: 'UNSTOPPABLE!', color: '#f59e0b' },
        { threshold: 15, label: 'LEGENDARY!', color: '#ef4444' },
        { threshold: 20, label: 'GODLIKE!', color: '#fbbf24' }
    ],
    
    // Physics
    PHYSICS: {
        GRAVITY: 980, // px/s^2
        BOUNCE: 0.5,
        FRICTION: 0.3,
        AIR_RESISTANCE: 0.01,
        MAX_VELOCITY: 2000
    },
    
    // Animation
    ANIM: {
        BLOCK_PLACE: 200,
        LINE_CLEAR: 400,
        BLOCK_APPEAR: 300,
        COMBO_DISPLAY: 1200,
        LEVEL_UP: 2000
    },
    
    // Level/XP
    LEVEL: {
        MAX_LEVEL: 100,
        XP_BASE: 100,
        XP_MULT: 1.25
    },
    
    // Currency
    STARTING_COINS: 500,
    STARTING_GEMS: 50,
    STARTING_ENERGY: 5,
    MAX_ENERGY: 5,
    ENERGY_REGEN_MS: 600000, // 10分
    
    // Bot Difficulty
    BOT_DIFFICULTIES: {
        BEGINNER: 'beginner',
        EASY: 'easy',
        NORMAL: 'normal',
        HARD: 'hard',
        EXPERT: 'expert',
        MASTER: 'master',
        GRANDMASTER: 'grandmaster',
        NIGHTMARE: 'nightmare'
    },
    
    // Storage keys
    STORAGE: {
        STATE: 'bb_state',
        SETTINGS: 'bb_settings',
        PROGRESS: 'bb_progress',
        INVENTORY: 'bb_inventory',
        UPGRADES: 'bb_upgrades',
        ACHIEVEMENTS: 'bb_achievements',
        STATS: 'bb_stats',
        STORY: 'bb_story',
        HIGH_SCORES: 'bb_high_scores'
    },
    
    // Canvas settings
    CANVAS: {
        MAX_DPR: 3,
        DEFAULT_DPR: 2
    },
    
    // Particle
    PARTICLE: {
        MAX_PARTICLES: 500,
        DEFAULT_LIFE: 1000
    },
    
    // Events
    EVENTS: {
        BLOCK_PLACED: 'block_placed',
        LINE_CLEARED: 'line_cleared',
        COMBO: 'combo',
        GAME_OVER: 'game_over',
        LEVEL_UP: 'level_up',
        ITEM_USED: 'item_used',
        ACHIEVEMENT: 'achievement',
        PURCHASE: 'purchase',
        SCREEN_CHANGE: 'screen_change'
    }
};

// Freeze to prevent accidental modification
Object.freeze(BB_CONSTANTS);
Object.freeze(BB_CONSTANTS.MODES);
Object.freeze(BB_CONSTANTS.PHYSICS);
Object.freeze(BB_CONSTANTS.ANIM);
Object.freeze(BB_CONSTANTS.LEVEL);
Object.freeze(BB_CONSTANTS.BOT_DIFFICULTIES);
Object.freeze(BB_CONSTANTS.STORAGE);
Object.freeze(BB_CONSTANTS.EVENTS);
