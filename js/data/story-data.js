/**
 * Block Blast Ultimate - Story Characters
 * ストーリーモードのキャラクター定義
 */

const BB_STORY_CHARS = {
    hero: {
        id: 'hero',
        name: '主人公',
        color: '#6366f1',
        portraitBg: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
        portraitIcon: 'fa-user-astronaut',
        desc: '伝説のブロックマスターとなるべく旅する勇者'
    },
    mentor: {
        id: 'mentor',
        name: 'エルドラ老師',
        color: '#f59e0b',
        portraitBg: 'linear-gradient(135deg, #78350f 0%, #f59e0b 100%)',
        portraitIcon: 'fa-hat-wizard',
        desc: 'ブロックの知恵を授ける賢者'
    },
    rival: {
        id: 'rival',
        name: 'クリムゾン',
        color: '#ef4444',
        portraitBg: 'linear-gradient(135deg, #7f1d1d 0%, #ef4444 100%)',
        portraitIcon: 'fa-fire',
        desc: '情熱的なライバル。常に高みを目指す'
    },
    ally: {
        id: 'ally',
        name: 'ルナ',
        color: '#ec4899',
        portraitBg: 'linear-gradient(135deg, #831843 0%, #ec4899 100%)',
        portraitIcon: 'fa-moon',
        desc: '冷静沈着な仲間。月のように静かな戦闘スタイル'
    },
    ally2: {
        id: 'ally2',
        name: 'アレクス',
        color: '#22c55e',
        portraitBg: 'linear-gradient(135deg, #166534 0%, #22c55e 100%)',
        portraitIcon: 'fa-leaf',
        desc: '自然を愛する戦士。防御的な戦術が得意'
    },
    villain: {
        id: 'villain',
        name: '影の王',
        color: '#000000',
        portraitBg: 'linear-gradient(135deg, #0f0f1e 0%, #4c1d95 100%)',
        portraitIcon: 'fa-skull',
        desc: '世界に混沌をもたらす存在'
    },
    boss1: {
        id: 'boss1',
        name: 'ゴーレム',
        color: '#78716c',
        portraitBg: 'linear-gradient(135deg, #44403c 0%, #a8a29e 100%)',
        portraitIcon: 'fa-mountain',
        desc: '岩石のボス。堅実で重厚な戦闘スタイル'
    },
    boss2: {
        id: 'boss2',
        name: 'ドラゴン',
        color: '#dc2626',
        portraitBg: 'linear-gradient(135deg, #7c2d12 0%, #dc2626 100%)',
        portraitIcon: 'fa-dragon',
        desc: '炎の王者。猛烈な攻撃で相手を圧倒する'
    },
    boss3: {
        id: 'boss3',
        name: 'フェニックス',
        color: '#f97316',
        portraitBg: 'linear-gradient(135deg, #c2410c 0%, #fbbf24 100%)',
        portraitIcon: 'fa-fire-flame-curved',
        desc: '不死鳥の精。復活の力を持つ'
    },
    npc1: {
        id: 'npc1',
        name: '村長',
        color: '#84cc16',
        portraitBg: 'linear-gradient(135deg, #365314 0%, #84cc16 100%)',
        portraitIcon: 'fa-user-tie',
        desc: '小さな村を治める長老'
    },
    npc2: {
        id: 'npc2',
        name: '謎の商人',
        color: '#a855f7',
        portraitBg: 'linear-gradient(135deg, #3b0764 0%, #a855f7 100%)',
        portraitIcon: 'fa-user-secret',
        desc: 'あらゆる商品を扱う謎めいた人物'
    },
    narrator: {
        id: 'narrator',
        name: 'ナレーター',
        color: '#ffffff',
        portraitBg: 'transparent',
        portraitIcon: null,
        desc: '物語を語る声'
    },
    
    getById(id) {
        return this[id];
    }
};
