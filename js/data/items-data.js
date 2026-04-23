/**
 * Block Blast Ultimate - Items Data
 * ゲーム内アイテム定義
 */

const BB_ITEMS = {
    list: [
        // ===== Consumable =====
        {
            id: 'bomb',
            name: 'ボム',
            desc: '3x3範囲のブロックを爆破する',
            icon: 'fa-bomb',
            category: 'consumable',
            type: 'bomb',
            rarity: 'common',
            cost: { coins: 100 },
            stackable: true
        },
        {
            id: 'shuffle',
            name: 'シャッフル',
            desc: 'トレイのブロックをシャッフルする',
            icon: 'fa-random',
            category: 'consumable',
            type: 'shuffle',
            rarity: 'common',
            cost: { coins: 80 },
            stackable: true
        },
        {
            id: 'hammer',
            name: 'ハンマー',
            desc: '任意の1ブロックを破壊する',
            icon: 'fa-hammer',
            category: 'consumable',
            type: 'hammer',
            rarity: 'uncommon',
            cost: { coins: 150 },
            stackable: true
        },
        {
            id: 'rainbow',
            name: 'レインボー',
            desc: '任意の色の1ラインを消去',
            icon: 'fa-rainbow',
            category: 'consumable',
            type: 'rainbow',
            rarity: 'rare',
            cost: { gems: 10 },
            stackable: true
        },
        {
            id: 'mega_bomb',
            name: 'メガボム',
            desc: '5x5範囲のブロックを爆破',
            icon: 'fa-bomb',
            category: 'consumable',
            type: 'bomb',
            rarity: 'rare',
            cost: { gems: 15 },
            stackable: true
        },
        {
            id: 'row_clear',
            name: 'ロウクリア',
            desc: '1行を一気に消去',
            icon: 'fa-arrows-alt-h',
            category: 'consumable',
            type: 'row_clear',
            rarity: 'uncommon',
            cost: { coins: 200 },
            stackable: true
        },
        {
            id: 'col_clear',
            name: 'コルクリア',
            desc: '1列を一気に消去',
            icon: 'fa-arrows-alt-v',
            category: 'consumable',
            type: 'col_clear',
            rarity: 'uncommon',
            cost: { coins: 200 },
            stackable: true
        },
        
        // ===== Boost =====
        {
            id: 'score_x2',
            name: 'スコアx2',
            desc: '1ゲームの間スコア2倍',
            icon: 'fa-star',
            category: 'boost',
            type: 'boost',
            rarity: 'rare',
            cost: { gems: 20 },
            duration: 'game'
        },
        {
            id: 'coin_x2',
            name: 'コインx2',
            desc: '獲得コイン2倍（1ゲーム）',
            icon: 'fa-coins',
            category: 'boost',
            type: 'boost',
            rarity: 'rare',
            cost: { gems: 15 },
            duration: 'game'
        },
        {
            id: 'combo_shield',
            name: 'コンボシールド',
            desc: 'コンボが途切れない（10手）',
            icon: 'fa-shield-alt',
            category: 'boost',
            type: 'boost',
            rarity: 'epic',
            cost: { gems: 30 },
            duration: '10moves'
        },
        {
            id: 'xp_boost',
            name: 'XPブースト',
            desc: '経験値1.5倍（1時間）',
            icon: 'fa-level-up-alt',
            category: 'boost',
            type: 'boost',
            rarity: 'uncommon',
            cost: { gems: 10 },
            duration: '1hour'
        },
        
        // ===== Special =====
        {
            id: 'freeze',
            name: 'タイムフリーズ',
            desc: 'タイムアタックの時間を10秒停止',
            icon: 'fa-snowflake',
            category: 'special',
            type: 'freeze',
            rarity: 'epic',
            cost: { gems: 25 },
            stackable: true
        },
        {
            id: 'ghost',
            name: 'ゴースト',
            desc: '1回だけ不可能な配置を可能に',
            icon: 'fa-ghost',
            category: 'special',
            type: 'ghost',
            rarity: 'epic',
            cost: { gems: 40 },
            stackable: true
        },
        {
            id: 'magnet',
            name: 'マグネット',
            desc: 'ブロックが自動で最適配置',
            icon: 'fa-magnet',
            category: 'special',
            type: 'magnet',
            rarity: 'legendary',
            cost: { gems: 60 },
            stackable: true
        },
        {
            id: 'time_reverse',
            name: 'タイムリバース',
            desc: '直前の動作を取り消す',
            icon: 'fa-undo',
            category: 'special',
            type: 'undo',
            rarity: 'rare',
            cost: { gems: 12 },
            stackable: true
        },
        {
            id: 'revive',
            name: 'リバイブ',
            desc: 'ゲームオーバー後に復活',
            icon: 'fa-heart',
            category: 'special',
            type: 'revive',
            rarity: 'epic',
            cost: { gems: 50 },
            stackable: true
        },
        
        // ===== Rare =====
        {
            id: 'thunder',
            name: 'サンダーボルト',
            desc: 'ランダムに5個のブロックを消去',
            icon: 'fa-bolt',
            category: 'rare',
            type: 'thunder',
            rarity: 'legendary',
            cost: { gems: 80 },
            stackable: true
        },
        {
            id: 'meteor',
            name: 'メテオストライク',
            desc: '中央から広範囲を爆破',
            icon: 'fa-meteor',
            category: 'rare',
            type: 'meteor',
            rarity: 'legendary',
            cost: { gems: 100 },
            stackable: true
        },
        {
            id: 'phoenix',
            name: 'フェニックス',
            desc: 'ボードを完全にクリア',
            icon: 'fa-fire',
            category: 'rare',
            type: 'clear_all',
            rarity: 'mythic',
            cost: { gems: 200 },
            stackable: true
        },
        {
            id: 'dragon',
            name: 'ドラゴンブレス',
            desc: '対角線上のブロックを全て消去',
            icon: 'fa-dragon',
            category: 'rare',
            type: 'diagonal_clear',
            rarity: 'mythic',
            cost: { gems: 150 },
            stackable: true
        },
        {
            id: 'crystal',
            name: 'クリスタル召喚',
            desc: 'ランダムな場所に特殊ブロック生成',
            icon: 'fa-gem',
            category: 'rare',
            type: 'summon_crystal',
            rarity: 'legendary',
            cost: { gems: 70 },
            stackable: true
        }
    ],
    
    getById(id) {
        return this.list.find(i => i.id === id);
    },
    
    getByCategory(cat) {
        return this.list.filter(i => i.category === cat);
    },
    
    getByRarity(rarity) {
        return this.list.filter(i => i.rarity === rarity);
    },
    
    getRarityColor(rarity) {
        const colors = {
            common: '#9ca3af',
            uncommon: '#22c55e',
            rare: '#3b82f6',
            epic: '#a855f7',
            legendary: '#f59e0b',
            mythic: '#ef4444'
        };
        return colors[rarity] || colors.common;
    },
    
    getRarityName(rarity) {
        const names = {
            common: 'コモン',
            uncommon: 'アンコモン',
            rare: 'レア',
            epic: 'エピック',
            legendary: 'レジェンド',
            mythic: 'ミシック'
        };
        return names[rarity] || rarity;
    }
};
