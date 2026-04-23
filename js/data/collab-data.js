/**
 * Block Blast Ultimate - Collab Events
 * 外部コラボイベント定義
 */

const BB_COLLABS = {
    list: [
        {
            id: 'space_odyssey',
            title: 'スペースオデッセイ',
            subtitle: '宇宙SFブランドとのコラボ',
            label: 'COLLAB EVENT',
            bgClass: 'collab-bg-1',
            silhouette: 'fa-rocket',
            isNew: true,
            endTime: Date.now() + 7 * 24 * 3600 * 1000,
            description: '未知の惑星を探索せよ。コラボ限定の宇宙テーマブロック＆キャラクターが登場！',
            rewards: [
                { type: 'block_style', name: '宇宙船ブロック' },
                { type: 'theme', name: 'スペーステーマ' },
                { type: 'item', name: 'メテオストライク×3' },
                { type: 'avatar', name: '宇宙飛行士アバター' }
            ],
            tasks: [
                { desc: 'クラシックモードで10回プレイ', progress: 0, target: 10, reward: 'ジェム×50' },
                { desc: 'コンボ5以上を達成', progress: 0, target: 5, reward: 'コイン×2000' },
                { desc: 'スコア50,000達成', progress: 0, target: 50000, reward: 'コラボブロック' },
                { desc: 'すべてのタスクをクリア', progress: 0, target: 1, reward: '限定アバター' }
            ]
        },
        {
            id: 'samurai_legends',
            title: 'サムライレジェンド',
            subtitle: '時代劇アニメとのコラボ',
            label: '期間限定',
            bgClass: 'collab-bg-2',
            silhouette: 'fa-khanda',
            isNew: false,
            endTime: Date.now() + 14 * 24 * 3600 * 1000,
            description: '名誉と勇気の物語。侍テーマの限定コンテンツが登場！',
            rewards: [
                { type: 'block_style', name: '侍の兜ブロック' },
                { type: 'theme', name: '戦国テーマ' },
                { type: 'item', name: 'ドラゴンブレス×2' }
            ],
            tasks: [
                { desc: 'ボット対戦で5勝', progress: 0, target: 5, reward: 'ジェム×100' },
                { desc: 'エキスパートAI撃破', progress: 0, target: 1, reward: '限定アイテム' }
            ]
        },
        {
            id: 'magical_girl',
            title: '魔法少女☆キラキラ',
            subtitle: '人気アニメコラボ',
            label: 'アニメコラボ',
            bgClass: 'collab-bg-3',
            silhouette: 'fa-wand-magic-sparkles',
            isNew: true,
            endTime: Date.now() + 30 * 24 * 3600 * 1000,
            description: '輝く魔法の力でブロックを消せ！キラキラのコラボブロック登場。',
            rewards: [
                { type: 'block_style', name: 'キラキラブロック' },
                { type: 'theme', name: 'パステル魔法' },
                { type: 'animation', name: '魔法少女変身エフェクト' }
            ],
            tasks: [
                { desc: 'ストーリーモード第1章クリア', progress: 0, target: 1, reward: 'コラボスキン' },
                { desc: 'スコア100,000達成', progress: 0, target: 100000, reward: 'ジェム×200' }
            ]
        },
        {
            id: 'galaxy_heroes',
            title: 'ギャラクシーヒーローズ',
            subtitle: '宇宙戦隊コラボ',
            label: 'SPECIAL',
            bgClass: 'collab-bg-4',
            silhouette: 'fa-robot',
            isNew: false,
            endTime: Date.now() + 21 * 24 * 3600 * 1000,
            description: '5人のヒーローが結集！限定ブロックと特殊アニメーションが登場！',
            rewards: [
                { type: 'block_style', name: 'ヒーローブロック' },
                { type: 'theme', name: 'ヒーローテーマ' },
                { type: 'bundle', name: 'ヒーローアイテムセット' }
            ],
            tasks: [
                { desc: '毎日ログイン', progress: 0, target: 7, reward: 'ジェム×50/日' }
            ]
        },
        {
            id: 'retro_arcade',
            title: 'レトロアーケード',
            subtitle: '80年代アーケードゲームコラボ',
            label: 'RETRO',
            bgClass: 'collab-bg-2',
            silhouette: 'fa-gamepad',
            isNew: false,
            endTime: Date.now() + 10 * 24 * 3600 * 1000,
            description: 'ピクセルアートの世界へ。8ビット時代の名作ゲームとのコラボ！',
            rewards: [
                { type: 'block_style', name: 'ピクセルブロック' },
                { type: 'theme', name: 'レトロアーケード' }
            ],
            tasks: [
                { desc: 'ピクセルブロックで10ライン消去', progress: 0, target: 10, reward: 'レトロ音源' }
            ]
        },
        {
            id: 'cyberpunk_future',
            title: 'サイバーパンク2099',
            subtitle: '近未来SFコラボ',
            label: 'FUTURE',
            bgClass: 'collab-bg-1',
            silhouette: 'fa-microchip',
            isNew: true,
            endTime: Date.now() + 45 * 24 * 3600 * 1000,
            description: 'ネオンと雨の街を駆け抜けろ！サイバーパンクの世界観満載のコンテンツ！',
            rewards: [
                { type: 'block_style', name: 'ネオンブロック' },
                { type: 'theme', name: 'サイバーパンクテーマ' },
                { type: 'animation', name: 'グリッチエフェクト' }
            ],
            tasks: [
                { desc: 'スコア200,000達成', progress: 0, target: 200000, reward: 'ネオンテーマ' }
            ]
        }
    ],
    
    getById(id) {
        return this.list.find(c => c.id === id);
    },
    
    getActive() {
        const now = Date.now();
        return this.list.filter(c => c.endTime > now);
    },
    
    getTimeLeft(collab) {
        const ms = collab.endTime - Date.now();
        if (ms < 0) return '終了';
        const days = Math.floor(ms / (24 * 3600 * 1000));
        const hours = Math.floor((ms % (24 * 3600 * 1000)) / (3600 * 1000));
        if (days > 0) return `${days}日${hours}時間`;
        return `${hours}時間`;
    }
};
