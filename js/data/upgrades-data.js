/**
 * Block Blast Ultimate - Upgrades Data
 * 永続強化アップグレード
 */

const BB_UPGRADES = {
    list: [
        // ===== Score Category =====
        {
            id: 'score_boost',
            name: 'スコアブースト',
            desc: 'すべてのスコアを増加',
            icon: 'fa-star',
            category: 'score',
            maxLevel: 10,
            baseCost: 500,
            costMult: 1.5,
            valuePerLevel: 5, // %
            unit: '%'
        },
        {
            id: 'line_bonus',
            name: 'ラインボーナス',
            desc: 'ライン消去ボーナス増加',
            icon: 'fa-equals',
            category: 'score',
            maxLevel: 10,
            baseCost: 400,
            costMult: 1.4,
            valuePerLevel: 10,
            unit: '%'
        },
        {
            id: 'perfect_bonus',
            name: 'パーフェクトボーナス',
            desc: '空盤面ボーナスの増加',
            icon: 'fa-medal',
            category: 'score',
            maxLevel: 5,
            baseCost: 1000,
            costMult: 2.0,
            valuePerLevel: 100,
            unit: '%'
        },
        {
            id: 'coin_multiplier',
            name: 'コイン倍率',
            desc: '獲得コインが増加',
            icon: 'fa-coins',
            category: 'score',
            maxLevel: 20,
            baseCost: 300,
            costMult: 1.3,
            valuePerLevel: 5,
            unit: '%'
        },
        {
            id: 'xp_multiplier',
            name: 'XP倍率',
            desc: '獲得XPが増加',
            icon: 'fa-level-up-alt',
            category: 'score',
            maxLevel: 15,
            baseCost: 400,
            costMult: 1.4,
            valuePerLevel: 5,
            unit: '%'
        },
        
        // ===== Combo Category =====
        {
            id: 'combo_boost',
            name: 'コンボブースト',
            desc: 'コンボ倍率が増加',
            icon: 'fa-fire',
            category: 'combo',
            maxLevel: 10,
            baseCost: 600,
            costMult: 1.6,
            valuePerLevel: 10,
            unit: '%'
        },
        {
            id: 'combo_duration',
            name: 'コンボ持続',
            desc: 'コンボ持続時間が延長',
            icon: 'fa-clock',
            category: 'combo',
            maxLevel: 5,
            baseCost: 800,
            costMult: 1.7,
            valuePerLevel: 1000,
            unit: 'ms'
        },
        {
            id: 'chain_master',
            name: 'チェーンマスター',
            desc: '連鎖時の追加ボーナス',
            icon: 'fa-link',
            category: 'combo',
            maxLevel: 8,
            baseCost: 700,
            costMult: 1.5,
            valuePerLevel: 15,
            unit: '%'
        },
        {
            id: 'super_combo',
            name: 'スーパーコンボ',
            desc: '5コンボ以上のボーナス強化',
            icon: 'fa-bolt',
            category: 'combo',
            maxLevel: 5,
            baseCost: 1500,
            costMult: 2.0,
            valuePerLevel: 20,
            unit: '%'
        },
        
        // ===== Item Category =====
        {
            id: 'item_capacity',
            name: 'アイテム容量',
            desc: '所持可能なアイテム数を増加',
            icon: 'fa-suitcase',
            category: 'item',
            maxLevel: 10,
            baseCost: 800,
            costMult: 1.5,
            valuePerLevel: 5,
            unit: '個'
        },
        {
            id: 'item_discount',
            name: 'アイテム割引',
            desc: 'アイテムのコスト削減',
            icon: 'fa-percent',
            category: 'item',
            maxLevel: 5,
            baseCost: 1200,
            costMult: 1.8,
            valuePerLevel: 5,
            unit: '%'
        },
        {
            id: 'bomb_power',
            name: 'ボムパワー',
            desc: 'ボムの範囲が拡大',
            icon: 'fa-bomb',
            category: 'item',
            maxLevel: 3,
            baseCost: 2000,
            costMult: 2.5,
            valuePerLevel: 1,
            unit: 'マス'
        },
        {
            id: 'lucky_draw',
            name: 'ラッキードロー',
            desc: 'レアアイテム入手率UP',
            icon: 'fa-clover',
            category: 'item',
            maxLevel: 5,
            baseCost: 1500,
            costMult: 2.0,
            valuePerLevel: 10,
            unit: '%'
        },
        {
            id: 'free_items',
            name: 'フリーアイテム',
            desc: '1ゲーム開始時に無料アイテム',
            icon: 'fa-gift',
            category: 'item',
            maxLevel: 3,
            baseCost: 3000,
            costMult: 3.0,
            valuePerLevel: 1,
            unit: '個'
        },
        
        // ===== Special Category =====
        {
            id: 'energy_max',
            name: '最大エネルギー',
            desc: '最大エネルギーが増加',
            icon: 'fa-bolt',
            category: 'special',
            maxLevel: 10,
            baseCost: 1000,
            costMult: 1.8,
            valuePerLevel: 1,
            unit: ''
        },
        {
            id: 'energy_regen',
            name: 'エネルギー回復',
            desc: 'エネルギー回復速度UP',
            icon: 'fa-sync',
            category: 'special',
            maxLevel: 5,
            baseCost: 1500,
            costMult: 2.0,
            valuePerLevel: 10,
            unit: '%'
        },
        {
            id: 'revive_cost',
            name: 'リバイブコスト',
            desc: '復活コスト削減',
            icon: 'fa-heart',
            category: 'special',
            maxLevel: 5,
            baseCost: 2000,
            costMult: 2.2,
            valuePerLevel: 10,
            unit: '%'
        },
        {
            id: 'block_preview',
            name: 'ブロック予測',
            desc: '次のブロックが表示',
            icon: 'fa-eye',
            category: 'special',
            maxLevel: 3,
            baseCost: 2500,
            costMult: 2.5,
            valuePerLevel: 1,
            unit: '手'
        },
        {
            id: 'undo_enabled',
            name: 'アンドゥ',
            desc: '1手戻すことができる',
            icon: 'fa-undo',
            category: 'special',
            maxLevel: 3,
            baseCost: 3000,
            costMult: 3.0,
            valuePerLevel: 1,
            unit: '回/戦'
        },
        {
            id: 'ghost_mode',
            name: 'ゴーストモード',
            desc: '配置ガイドラインの強化',
            icon: 'fa-ghost',
            category: 'special',
            maxLevel: 5,
            baseCost: 1200,
            costMult: 1.8,
            valuePerLevel: 20,
            unit: '%'
        }
    ],
    
    getById(id) {
        return this.list.find(u => u.id === id);
    },
    
    getByCategory(cat) {
        return this.list.filter(u => u.category === cat);
    },
    
    getCost(upgrade, currentLevel) {
        if (currentLevel >= upgrade.maxLevel) return null;
        return Math.floor(upgrade.baseCost * Math.pow(upgrade.costMult, currentLevel));
    },
    
    getCurrentValue(upgrade, level) {
        return level * upgrade.valuePerLevel;
    },
    
    getNextValue(upgrade, level) {
        return (level + 1) * upgrade.valuePerLevel;
    }
};
