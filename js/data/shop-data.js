/**
 * Block Blast Ultimate - Shop Items
 * ショップの商品定義
 */

const BB_SHOP = {
    featured: [
        {
            id: 'starter_pack',
            name: 'スターターパック',
            desc: '初心者向けお得セット',
            banner: 'banner-bundle',
            icon: 'fa-gift',
            price: 120,
            priceOriginal: 480,
            currency: 'real',
            discount: 75,
            badge: 'best',
            contents: [
                { type: 'coins', amount: 5000 },
                { type: 'gems', amount: 100 },
                { type: 'item', itemId: 'bomb', amount: 5 },
                { type: 'item', itemId: 'shuffle', amount: 5 },
                { type: 'item', itemId: 'hammer', amount: 3 }
            ]
        },
        {
            id: 'weekly_deal',
            name: '週末スペシャル',
            desc: '週末限定のお得セット',
            banner: 'banner-bundle',
            icon: 'fa-fire',
            price: 480,
            priceOriginal: 960,
            currency: 'real',
            discount: 50,
            badge: 'hot',
            contents: [
                { type: 'coins', amount: 20000 },
                { type: 'gems', amount: 500 },
                { type: 'item', itemId: 'mega_bomb', amount: 10 },
                { type: 'item', itemId: 'rainbow', amount: 5 }
            ]
        },
        {
            id: 'legendary_box',
            name: 'レジェンドボックス',
            desc: 'レア・レジェンドアイテム確定',
            banner: 'banner-bundle',
            icon: 'fa-box',
            price: 980,
            currency: 'real',
            badge: 'new',
            contents: [
                { type: 'coins', amount: 50000 },
                { type: 'gems', amount: 1500 },
                { type: 'item', itemId: 'phoenix', amount: 3 },
                { type: 'item', itemId: 'dragon', amount: 5 }
            ]
        }
    ],
    
    gems: [
        {
            id: 'gems_60',
            name: 'ジェム ×60',
            desc: '少量ジェム',
            banner: 'banner-gems',
            icon: 'fa-gem',
            price: 120,
            currency: 'real',
            contents: [{ type: 'gems', amount: 60 }]
        },
        {
            id: 'gems_300',
            name: 'ジェム ×300',
            desc: 'お得! +20ボーナス',
            banner: 'banner-gems',
            icon: 'fa-gem',
            price: 480,
            currency: 'real',
            contents: [{ type: 'gems', amount: 300 }, { type: 'gems', amount: 20, label: 'ボーナス' }]
        },
        {
            id: 'gems_1000',
            name: 'ジェム ×1000',
            desc: '人気! +100ボーナス',
            banner: 'banner-gems',
            icon: 'fa-gem',
            price: 1480,
            currency: 'real',
            badge: 'hot',
            contents: [{ type: 'gems', amount: 1000 }, { type: 'gems', amount: 100, label: 'ボーナス' }]
        },
        {
            id: 'gems_3000',
            name: 'ジェム ×3000',
            desc: '大容量! +500ボーナス',
            banner: 'banner-gems',
            icon: 'fa-gem',
            price: 3900,
            currency: 'real',
            contents: [{ type: 'gems', amount: 3000 }, { type: 'gems', amount: 500, label: 'ボーナス' }]
        },
        {
            id: 'gems_7000',
            name: 'ジェム ×7000',
            desc: '超お得! +1500ボーナス',
            banner: 'banner-gems',
            icon: 'fa-gem',
            price: 7800,
            currency: 'real',
            badge: 'best',
            contents: [{ type: 'gems', amount: 7000 }, { type: 'gems', amount: 1500, label: 'ボーナス' }]
        }
    ],
    
    coins: [
        {
            id: 'coins_1k',
            name: 'コイン ×1,000',
            desc: '少量',
            banner: 'banner-coins',
            icon: 'fa-coins',
            price: 50,
            currency: 'gems',
            contents: [{ type: 'coins', amount: 1000 }]
        },
        {
            id: 'coins_5k',
            name: 'コイン ×5,000',
            desc: '+500ボーナス',
            banner: 'banner-coins',
            icon: 'fa-coins',
            price: 200,
            currency: 'gems',
            contents: [{ type: 'coins', amount: 5000 }, { type: 'coins', amount: 500 }]
        },
        {
            id: 'coins_20k',
            name: 'コイン ×20,000',
            desc: '+3,000ボーナス',
            banner: 'banner-coins',
            icon: 'fa-coins',
            price: 600,
            currency: 'gems',
            badge: 'best',
            contents: [{ type: 'coins', amount: 20000 }, { type: 'coins', amount: 3000 }]
        }
    ],
    
    bundles: [
        {
            id: 'bundle_items_basic',
            name: 'アイテム詰合せ',
            desc: '基本アイテムセット',
            banner: 'banner-bundle',
            icon: 'fa-toolbox',
            price: 300,
            currency: 'gems',
            contents: [
                { type: 'item', itemId: 'bomb', amount: 10 },
                { type: 'item', itemId: 'shuffle', amount: 10 },
                { type: 'item', itemId: 'hammer', amount: 5 }
            ]
        },
        {
            id: 'bundle_boost',
            name: 'ブーストセット',
            desc: 'ブースト系3種',
            banner: 'banner-bundle',
            icon: 'fa-rocket',
            price: 500,
            currency: 'gems',
            contents: [
                { type: 'item', itemId: 'score_x2', amount: 3 },
                { type: 'item', itemId: 'coin_x2', amount: 3 },
                { type: 'item', itemId: 'xp_boost', amount: 3 }
            ]
        },
        {
            id: 'bundle_legendary',
            name: 'レジェンドセット',
            desc: 'レアアイテムコレクション',
            banner: 'banner-bundle',
            icon: 'fa-trophy',
            price: 2000,
            currency: 'gems',
            badge: 'hot',
            contents: [
                { type: 'item', itemId: 'phoenix', amount: 2 },
                { type: 'item', itemId: 'dragon', amount: 3 },
                { type: 'item', itemId: 'thunder', amount: 5 },
                { type: 'item', itemId: 'meteor', amount: 3 }
            ]
        },
        {
            id: 'bundle_revive',
            name: 'リバイブパック',
            desc: '復活アイテム10個',
            banner: 'banner-bundle',
            icon: 'fa-heart',
            price: 400,
            currency: 'gems',
            contents: [
                { type: 'item', itemId: 'revive', amount: 10 }
            ]
        }
    ],
    
    vip: [
        {
            id: 'vip_monthly',
            name: 'VIPパス（月額）',
            desc: '30日間の特典',
            type: 'vip',
            duration: 30,
            price: 1480,
            currency: 'real',
            features: [
                { icon: 'fa-infinity', text: 'エネルギー無限' },
                { icon: 'fa-coins', text: '獲得コイン+50%' },
                { icon: 'fa-gem', text: '毎日ジェム30個' },
                { icon: 'fa-ad', text: '広告非表示' },
                { icon: 'fa-crown', text: '限定ブロックスキン' }
            ]
        }
    ],
    
    getAll() {
        return {
            featured: this.featured,
            gems: this.gems,
            coins: this.coins,
            bundles: this.bundles,
            vip: this.vip
        };
    },
    
    getById(id) {
        const all = [...this.featured, ...this.gems, ...this.coins, ...this.bundles, ...this.vip];
        return all.find(item => item.id === id);
    },
    
    getCategory(cat) {
        return this[cat] || [];
    }
};
