/**
 * Block Blast Ultimate - Bot Difficulty Data
 */

const BB_BOT_DATA = {
    difficulties: [
        {
            id: 'beginner',
            name: 'ビギナー',
            desc: 'ブロックパズル初心者向け。基本的な動きしかしません。',
            icon: 'fa-baby',
            color: '#22c55e',
            stars: 1,
            thinkTime: { min: 1500, max: 3000 },
            lookahead: 0,
            randomness: 0.7,
            mistakes: 0.4,
            winReward: { coins: 100, xp: 20 },
            aggression: 0.1,
            defense: 0.1
        },
        {
            id: 'easy',
            name: 'イージー',
            desc: '簡単な相手。たまにミスをします。',
            icon: 'fa-smile',
            color: '#06b6d4',
            stars: 2,
            thinkTime: { min: 1200, max: 2500 },
            lookahead: 1,
            randomness: 0.5,
            mistakes: 0.25,
            winReward: { coins: 200, xp: 40 },
            aggression: 0.2,
            defense: 0.2
        },
        {
            id: 'normal',
            name: 'ノーマル',
            desc: '標準的な相手。バランスの取れた戦い。',
            icon: 'fa-meh',
            color: '#6366f1',
            stars: 3,
            thinkTime: { min: 1000, max: 2000 },
            lookahead: 2,
            randomness: 0.3,
            mistakes: 0.15,
            winReward: { coins: 400, xp: 80, gems: 5 },
            aggression: 0.4,
            defense: 0.4
        },
        {
            id: 'hard',
            name: 'ハード',
            desc: '手強い相手。戦略的な動きをします。',
            icon: 'fa-angry',
            color: '#f59e0b',
            stars: 4,
            thinkTime: { min: 800, max: 1800 },
            lookahead: 3,
            randomness: 0.15,
            mistakes: 0.08,
            winReward: { coins: 700, xp: 150, gems: 10 },
            aggression: 0.6,
            defense: 0.5
        },
        {
            id: 'expert',
            name: 'エキスパート',
            desc: '熟練の戦士。高度な戦術を使います。',
            icon: 'fa-fire',
            color: '#ef4444',
            stars: 5,
            thinkTime: { min: 600, max: 1500 },
            lookahead: 4,
            randomness: 0.08,
            mistakes: 0.04,
            winReward: { coins: 1200, xp: 250, gems: 20 },
            aggression: 0.75,
            defense: 0.7
        },
        {
            id: 'master',
            name: 'マスター',
            desc: '至高の手練れ。ミスはほぼしません。',
            icon: 'fa-chess-king',
            color: '#a855f7',
            stars: 6,
            thinkTime: { min: 500, max: 1200 },
            lookahead: 5,
            randomness: 0.04,
            mistakes: 0.02,
            winReward: { coins: 2000, xp: 400, gems: 40 },
            aggression: 0.85,
            defense: 0.8
        },
        {
            id: 'grandmaster',
            name: 'グランドマスター',
            desc: '神の領域。最高難易度の戦闘が始まる。',
            icon: 'fa-crown',
            color: '#fbbf24',
            stars: 7,
            thinkTime: { min: 400, max: 1000 },
            lookahead: 6,
            randomness: 0.02,
            mistakes: 0.01,
            winReward: { coins: 3500, xp: 700, gems: 80 },
            aggression: 0.92,
            defense: 0.88
        },
        {
            id: 'nightmare',
            name: 'ナイトメア',
            desc: '悪夢のAI。勝利すれば伝説となるでしょう。',
            icon: 'fa-skull',
            color: '#ef4444',
            stars: 8,
            thinkTime: { min: 300, max: 800 },
            lookahead: 8,
            randomness: 0.005,
            mistakes: 0,
            winReward: { coins: 5000, xp: 1500, gems: 200 },
            aggression: 1.0,
            defense: 1.0,
            special: 'perfect_play'
        }
    ],
    
    names: [
        'AI-ALPHA', 'NEURAL-X', 'QUANTUM-7', 'CORTEX-9', 'SYNAPSE',
        'MATRIX', 'NEBULA', 'PHANTOM', 'ZEPHYR', 'ORACLE',
        'TITAN', 'APEX', 'OMEGA', 'VORTEX', 'CRIMSON',
        'SHADOW', 'PRIME', 'ECHO-1', 'NOVA', 'CIPHER'
    ],
    
    taunts: {
        beginner: [
            'ブロックって難しいな〜',
            'うーん、どこ置こうかな',
            'よーし、がんばろう！',
            'エラー... もう一度考える'
        ],
        normal: [
            'いい手を指したな',
            '次はどう来る？',
            'まだまだこれから',
            'フッ、読めてるよ'
        ],
        expert: [
            '君の実力を試させてもらう',
            '面白い、予想外の一手だ',
            'その動きは見切っている',
            '完璧な配置だ'
        ],
        nightmare: [
            'お前の敗北は決定している',
            '抵抗は無駄だ',
            'これが最高の戦術だ',
            '終わりにしよう'
        ]
    },
    
    getById(id) {
        return this.difficulties.find(d => d.id === id);
    },
    
    getRandomName() {
        return BB_Utils.pick(this.names);
    },
    
    getTaunt(difficulty) {
        const tier = difficulty === 'beginner' || difficulty === 'easy' ? 'beginner'
                   : difficulty === 'normal' || difficulty === 'hard' ? 'normal'
                   : difficulty === 'expert' || difficulty === 'master' ? 'expert'
                   : 'nightmare';
        return BB_Utils.pick(this.taunts[tier]);
    }
};
