/**
 * Block Blast Ultimate - Game Configuration
 * デフォルト設定値とグローバル設定
 */

const BB_CONFIG = {
    // Default settings
    defaultSettings: {
        // General
        language: 'ja',
        theme: 'dark',
        vibration: true,
        notifications: true,
        
        // Graphics
        blockStyle: 'classic',
        quality: 'high',
        resolution: 128,
        shadows: true,
        bloom: true,
        particles: true,
        reflection: true,
        
        // Animation
        animation: true,
        superAnimation: false,
        animSpeed: 1.0,
        animDrop: true,
        animClear: true,
        animCombo: true,
        animShake: true,
        animSlowmo: false,
        
        // Audio
        masterVol: 80,
        bgmVol: 70,
        sfxVol: 90,
        voiceVol: 80,
        sound3d: true,
        
        // Controls
        controlMethod: 'drag',
        dragSensitivity: 50,
        blockOffset: 20,
        placementPreview: true,
        snap: true,
        lefty: false,
        
        // Advanced
        fpsLimit: 60,
        physics: true,
        gravity: 1.0,
        bounce: 0.5,
        friction: 0.3,
        debug: false,
        fpsShow: false
    },
    
    // Quality presets
    qualityPresets: {
        low: {
            resolution: 32,
            shadows: false,
            bloom: false,
            particles: false,
            reflection: false,
            superAnimation: false
        },
        medium: {
            resolution: 64,
            shadows: true,
            bloom: false,
            particles: true,
            reflection: false,
            superAnimation: false
        },
        high: {
            resolution: 128,
            shadows: true,
            bloom: true,
            particles: true,
            reflection: true,
            superAnimation: false
        },
        ultra: {
            resolution: 256,
            shadows: true,
            bloom: true,
            particles: true,
            reflection: true,
            superAnimation: true
        }
    },
    
    // Game balance
    balance: {
        // Scoring multipliers
        scoreComboMult: [1, 1, 1.5, 2, 2.5, 3, 4, 5, 7, 10],
        
        // Level difficulty
        difficultyLevels: [
            { level: 1, scoreMultiplier: 1.0, lineBonus: 100 },
            { level: 5, scoreMultiplier: 1.2, lineBonus: 150 },
            { level: 10, scoreMultiplier: 1.5, lineBonus: 200 },
            { level: 20, scoreMultiplier: 2.0, lineBonus: 300 },
            { level: 50, scoreMultiplier: 3.0, lineBonus: 500 }
        ],
        
        // Item drop rates
        itemDropRates: {
            common: 0.5,
            uncommon: 0.3,
            rare: 0.15,
            epic: 0.04,
            legendary: 0.009,
            mythic: 0.001
        },
        
        // Reward multipliers
        rewards: {
            lineCleared: 10,
            comboBonus: 5,
            perfectBoard: 100,
            dailyMission: 50
        }
    },
    
    // Audio frequencies (for web audio)
    audio: {
        place: 440,
        clear: 660,
        combo: 880,
        levelUp: 1100,
        gameOver: 220,
        click: 550
    },
    
    // API
    version: '2.4.7',
    buildDate: '2026-04-23',
    
    // Performance targets
    targetFPS: 60,
    minFPS: 30
};
