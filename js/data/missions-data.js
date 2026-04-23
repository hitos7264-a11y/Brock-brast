/**
 * Block Blast Ultimate - Daily/Weekly Missions
 */

const BB_MISSIONS = {
    daily: [
        { id: 'daily_play_3', name: '3ゲームプレイ', icon: 'fa-play', target: 3, type: 'play', reward: { coins: 200, xp: 50 } },
        { id: 'daily_play_5', name: '5ゲームプレイ', icon: 'fa-play', target: 5, type: 'play', reward: { coins: 400, xp: 100 } },
        { id: 'daily_score_5k', name: '1ゲームで5,000スコア', icon: 'fa-star', target: 5000, type: 'single_score', reward: { coins: 300, gems: 5 } },
        { id: 'daily_score_10k', name: '1ゲームで10,000スコア', icon: 'fa-star', target: 10000, type: 'single_score', reward: { gems: 10 } },
        { id: 'daily_lines_20', name: '20ライン消去', icon: 'fa-minus', target: 20, type: 'lines', reward: { coins: 200 } },
        { id: 'daily_lines_50', name: '50ライン消去', icon: 'fa-minus', target: 50, type: 'lines', reward: { coins: 500, gems: 5 } },
        { id: 'daily_combo_3', name: '3コンボ達成', icon: 'fa-fire', target: 3, type: 'combo', reward: { coins: 150 } },
        { id: 'daily_combo_5', name: '5コンボ達成', icon: 'fa-fire', target: 5, type: 'combo', reward: { coins: 300, gems: 5 } },
        { id: 'daily_bot_win', name: 'ボットに勝利', icon: 'fa-robot', target: 1, type: 'bot_win', reward: { coins: 400, gems: 5 } },
        { id: 'daily_story_play', name: 'ストーリー1章プレイ', icon: 'fa-book', target: 1, type: 'story_play', reward: { coins: 200 } },
        { id: 'daily_use_item', name: 'アイテムを使う', icon: 'fa-flask', target: 1, type: 'item_use', reward: { coins: 100 } },
        { id: 'daily_place_100', name: '100ブロック配置', icon: 'fa-cube', target: 100, type: 'blocks_placed', reward: { coins: 250 } }
    ],
    
    weekly: [
        { id: 'weekly_play_20', name: '20ゲームプレイ', icon: 'fa-play', target: 20, type: 'play', reward: { coins: 2000, gems: 50 } },
        { id: 'weekly_score_500k', name: '累計スコア500,000', icon: 'fa-star', target: 500000, type: 'total_score', reward: { gems: 100 } },
        { id: 'weekly_combo_15', name: '15コンボ達成', icon: 'fa-fire', target: 15, type: 'combo', reward: { gems: 80 } },
        { id: 'weekly_bot_wins_5', name: 'ボットに5勝', icon: 'fa-robot', target: 5, type: 'bot_win', reward: { gems: 60 } },
        { id: 'weekly_story_5', name: 'ストーリー5章クリア', icon: 'fa-book', target: 5, type: 'story_clear', reward: { gems: 100 } }
    ],
    
    getDailySet(count = 3) {
        return BB_Utils.shuffle(this.daily).slice(0, count);
    },
    
    getWeeklySet(count = 3) {
        return BB_Utils.shuffle(this.weekly).slice(0, count);
    }
};
