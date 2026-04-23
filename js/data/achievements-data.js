/**
 * Block Blast Ultimate - Achievements Data
 */

const BB_ACHIEVEMENTS = {
    list: [
        // Score achievements
        { id: 'score_1k', name: '初心者卒業', desc: 'スコア1,000達成', icon: 'fa-star', target: 1000, stat: 'score', reward: { coins: 100 } },
        { id: 'score_5k', name: '中級者', desc: 'スコア5,000達成', icon: 'fa-star', target: 5000, stat: 'score', reward: { coins: 500 } },
        { id: 'score_10k', name: '達人', desc: 'スコア10,000達成', icon: 'fa-star', target: 10000, stat: 'score', reward: { coins: 1000, gems: 10 } },
        { id: 'score_50k', name: 'エキスパート', desc: 'スコア50,000達成', icon: 'fa-star', target: 50000, stat: 'score', reward: { gems: 50 } },
        { id: 'score_100k', name: 'マスター', desc: 'スコア100,000達成', icon: 'fa-star', target: 100000, stat: 'score', reward: { gems: 100 } },
        { id: 'score_500k', name: 'グランドマスター', desc: 'スコア500,000達成', icon: 'fa-crown', target: 500000, stat: 'score', reward: { gems: 500 } },
        { id: 'score_1m', name: 'レジェンド', desc: 'スコア1,000,000達成', icon: 'fa-crown', target: 1000000, stat: 'score', reward: { gems: 1000 } },
        
        // Combo achievements
        { id: 'combo_5', name: 'コンボ5', desc: '5コンボ達成', icon: 'fa-fire', target: 5, stat: 'combo', reward: { coins: 200 } },
        { id: 'combo_10', name: 'コンボ10', desc: '10コンボ達成', icon: 'fa-fire', target: 10, stat: 'combo', reward: { coins: 500, gems: 10 } },
        { id: 'combo_20', name: 'コンボ20', desc: '20コンボ達成', icon: 'fa-fire', target: 20, stat: 'combo', reward: { gems: 50 } },
        { id: 'combo_50', name: 'コンボ無双', desc: '50コンボ達成', icon: 'fa-fire', target: 50, stat: 'combo', reward: { gems: 200 } },
        
        // Line clear achievements
        { id: 'lines_100', name: 'ラインクラッシャー', desc: '100ライン消去', icon: 'fa-minus', target: 100, stat: 'lines', reward: { coins: 500 } },
        { id: 'lines_1000', name: 'ライン大王', desc: '1,000ライン消去', icon: 'fa-minus', target: 1000, stat: 'lines', reward: { gems: 50 } },
        { id: 'lines_10000', name: 'ライン神', desc: '10,000ライン消去', icon: 'fa-minus', target: 10000, stat: 'lines', reward: { gems: 500 } },
        
        // Block placement
        { id: 'blocks_1000', name: 'ブロック職人', desc: '1,000ブロック配置', icon: 'fa-cube', target: 1000, stat: 'blocks', reward: { coins: 500 } },
        { id: 'blocks_10000', name: '建築家', desc: '10,000ブロック配置', icon: 'fa-cube', target: 10000, stat: 'blocks', reward: { gems: 100 } },
        
        // Play count
        { id: 'games_10', name: '新人プレイヤー', desc: '10ゲームプレイ', icon: 'fa-play', target: 10, stat: 'games', reward: { coins: 200 } },
        { id: 'games_100', name: 'ベテラン', desc: '100ゲームプレイ', icon: 'fa-play', target: 100, stat: 'games', reward: { gems: 50 } },
        { id: 'games_1000', name: '廃人', desc: '1,000ゲームプレイ', icon: 'fa-play', target: 1000, stat: 'games', reward: { gems: 500 } },
        
        // Story
        { id: 'story_ch1', name: 'はじまりの一歩', desc: '第1章クリア', icon: 'fa-book-open', target: 1, stat: 'story_chapters', reward: { gems: 20 } },
        { id: 'story_ch10', name: '物語の中盤', desc: '第10章クリア', icon: 'fa-book', target: 10, stat: 'story_chapters', reward: { gems: 100 } },
        { id: 'story_ch25', name: 'ストーリー半ば', desc: '第25章クリア', icon: 'fa-book', target: 25, stat: 'story_chapters', reward: { gems: 250 } },
        { id: 'story_ch50', name: '完全踏破', desc: '全50章クリア', icon: 'fa-trophy', target: 50, stat: 'story_chapters', reward: { gems: 1000 } },
        
        // Bot battle
        { id: 'bot_win_1', name: '初勝利', desc: 'ボットに勝利', icon: 'fa-robot', target: 1, stat: 'bot_wins', reward: { coins: 300 } },
        { id: 'bot_win_10', name: 'バトラー', desc: 'ボットに10勝', icon: 'fa-robot', target: 10, stat: 'bot_wins', reward: { gems: 30 } },
        { id: 'bot_win_100', name: 'バトルマスター', desc: 'ボットに100勝', icon: 'fa-robot', target: 100, stat: 'bot_wins', reward: { gems: 300 } },
        { id: 'bot_beat_nightmare', name: '悪夢の超越者', desc: 'ナイトメアを撃破', icon: 'fa-skull', target: 1, stat: 'bot_nightmare_win', reward: { gems: 1000 } },
        
        // Special
        { id: 'perfect_1', name: '完璧', desc: '空の盤面にする', icon: 'fa-medal', target: 1, stat: 'perfect', reward: { gems: 50 } },
        { id: 'perfect_10', name: 'パーフェクトマスター', desc: '空盤面を10回達成', icon: 'fa-medal', target: 10, stat: 'perfect', reward: { gems: 200 } },
        { id: 'level_10', name: 'レベル10', desc: 'プレイヤーレベル10到達', icon: 'fa-level-up-alt', target: 10, stat: 'player_level', reward: { gems: 100 } },
        { id: 'level_50', name: 'レベル50', desc: 'プレイヤーレベル50到達', icon: 'fa-level-up-alt', target: 50, stat: 'player_level', reward: { gems: 500 } },
        { id: 'level_max', name: '最高レベル', desc: 'プレイヤーレベル100到達', icon: 'fa-crown', target: 100, stat: 'player_level', reward: { gems: 2000 } },
        
        // Collection
        { id: 'all_blocks', name: 'コレクター', desc: '全ブロックスキン入手', icon: 'fa-palette', target: 12, stat: 'block_skins', reward: { gems: 500 } },
        { id: 'all_themes', name: 'テーママスター', desc: '全テーマ入手', icon: 'fa-paint-brush', target: 6, stat: 'themes', reward: { gems: 300 } }
    ],
    
    getById(id) {
        return this.list.find(a => a.id === id);
    },
    
    getByStat(stat) {
        return this.list.filter(a => a.stat === stat);
    }
};
