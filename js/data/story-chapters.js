/**
 * Block Blast Ultimate - Story Chapters
 * ストーリーモードの章定義（全50章）
 */

const BB_STORY_CHAPTERS = [
    {
        id: 1, number: 'PROLOGUE', title: '目覚め', bgClass: 'chapter-bg-1',
        desc: 'すべての始まり。ブロックの世界に迷い込んだ主人公の冒険が始まる。',
        unlocked: true, difficulty: 1, scoreTarget: 500, moveLimit: null,
        rewards: { coins: 500, xp: 100, gems: 10 },
        scenes: [
            { speaker: 'narrator', text: '――光に満ちた世界が、音もなく崩れ始めた。' },
            { speaker: 'narrator', text: '色とりどりのブロックが空から降り注ぎ、現実を侵食していく...' },
            { speaker: 'hero', text: 'ここは...どこだ？', emotion: 'confused' },
            { speaker: 'mentor', text: 'おお、目覚めたか、勇者よ。', emotion: 'calm' },
            { speaker: 'hero', text: 'あなたは誰です？そして、ここは？' },
            { speaker: 'mentor', text: 'わしはエルドラ。この「ブロック次元」の番人じゃ。' },
            { speaker: 'mentor', text: 'そしてお前は...選ばれし者。ブロックを操る力を持つ者じゃ。' },
            { speaker: 'hero', text: '選ばれし者...？', emotion: 'confused' },
            { speaker: 'mentor', text: 'さあ、試練を受けてもらおう。目の前のブロックを配置し、ラインを消すのじゃ。' }
        ]
    },
    {
        id: 2, number: 'CHAPTER 1', title: '最初の一歩', bgClass: 'chapter-bg-1',
        desc: '基本を学び、ブロック配置の技を磨く。',
        unlocked: false, difficulty: 1, scoreTarget: 1000, moveLimit: null,
        rewards: { coins: 800, xp: 150, gems: 15 },
        scenes: [
            { speaker: 'mentor', text: 'よくやった。基本は理解したようじゃな。' },
            { speaker: 'mentor', text: '次はより多くのブロックを操ってみよ。' },
            { speaker: 'hero', text: 'はい、エルドラ先生！' },
            { speaker: 'mentor', text: '先生か...フッ、久しく呼ばれていない響きじゃ。' }
        ]
    },
    {
        id: 3, number: 'CHAPTER 2', title: 'コンボの真髄', bgClass: 'chapter-bg-1',
        desc: '連鎖消去のテクニックを習得する。',
        unlocked: false, difficulty: 2, scoreTarget: 2000, moveLimit: null,
        rewards: { coins: 1000, xp: 200, gems: 20 },
        scenes: [
            { speaker: 'mentor', text: '次に教えるのは「コンボ」じゃ。' },
            { speaker: 'mentor', text: '連続でラインを消すことで、スコアが飛躍的に上がる。' },
            { speaker: 'hero', text: 'コンボ...どうすればいいんですか？' },
            { speaker: 'mentor', text: '先を読むのじゃ。何手先までブロックがどう繋がるか...' }
        ]
    },
    {
        id: 4, number: 'CHAPTER 3', title: '赤き炎', bgClass: 'chapter-bg-3',
        desc: '情熱的なライバル・クリムゾンとの初対戦。',
        unlocked: false, difficulty: 3, scoreTarget: 3000, moveLimit: 30,
        rewards: { coins: 1500, xp: 300, gems: 30 },
        scenes: [
            { speaker: 'narrator', text: '修行を重ねた主人公の前に、一人の男が立ちはだかる。' },
            { speaker: 'rival', text: 'ハッ、お前が新人の勇者か。', emotion: 'smug' },
            { speaker: 'hero', text: '君は...？' },
            { speaker: 'rival', text: 'クリムゾン。お前の未来のライバルだ。' },
            { speaker: 'rival', text: 'この私に勝てたら、本物と認めてやろう。', emotion: 'confident' },
            { speaker: 'hero', text: '受けて立つ！' }
        ]
    },
    {
        id: 5, number: 'CHAPTER 4', title: '勝利の代償', bgClass: 'chapter-bg-3',
        desc: 'クリムゾンとの戦いの後、真の敵が現れる。',
        unlocked: false, difficulty: 3, scoreTarget: 4500, moveLimit: 25,
        rewards: { coins: 2000, xp: 400, gems: 40 },
        scenes: [
            { speaker: 'rival', text: 'クッ...まさか...敗れるとは...' },
            { speaker: 'hero', text: '良い戦いだったよ、クリムゾン。' },
            { speaker: 'rival', text: 'お前の力は本物だ。これからも共に歩もう。', emotion: 'respectful' },
            { speaker: 'narrator', text: 'その時、空が突然黒い影に覆われた――' },
            { speaker: 'villain', text: 'フフフ...面白い者たちだな。' }
        ]
    },
    {
        id: 6, number: 'CHAPTER 5', title: '影の王', bgClass: 'chapter-bg-5',
        desc: '世界を闇に染める影の王と対峙する。',
        unlocked: false, difficulty: 4, scoreTarget: 6000, moveLimit: 30,
        rewards: { coins: 2500, xp: 500, gems: 50 },
        scenes: [
            { speaker: 'villain', text: '私は影の王。この世界の真の支配者となる者だ。' },
            { speaker: 'hero', text: '支配？何を言っているんだ！' },
            { speaker: 'villain', text: 'お前たちのくだらないゲームを、終わらせに来た。' },
            { speaker: 'mentor', text: '何と...奴が復活したか...' },
            { speaker: 'hero', text: '先生、あいつを知ってるんですか？' },
            { speaker: 'mentor', text: '千年前に封印された古の敵じゃ。まさか...' }
        ]
    },
    {
        id: 7, number: 'CHAPTER 6', title: '月の光', bgClass: 'chapter-bg-5',
        desc: '新たな仲間・ルナとの出会い。',
        unlocked: false, difficulty: 4, scoreTarget: 7500, moveLimit: null,
        rewards: { coins: 3000, xp: 600, gems: 60 },
        scenes: [
            { speaker: 'ally', text: '...助けに来たわ。', emotion: 'calm' },
            { speaker: 'hero', text: '君は？' },
            { speaker: 'ally', text: 'ルナ。影の王を追っている者。' },
            { speaker: 'ally', text: 'あなたにしか倒せない...月はそう告げている。' }
        ]
    },
    {
        id: 8, number: 'CHAPTER 7', title: '村の危機', bgClass: 'chapter-bg-4',
        desc: '小さな村が影の軍勢に襲われる。',
        unlocked: false, difficulty: 5, scoreTarget: 9000, moveLimit: 35,
        rewards: { coins: 3500, xp: 700, gems: 70 },
        scenes: [
            { speaker: 'npc1', text: '勇者様！どうか我が村をお救いください！' },
            { speaker: 'hero', text: '影の軍勢ですね...任せてください。' },
            { speaker: 'ally', text: '私も行くわ。' }
        ]
    },
    {
        id: 9, number: 'CHAPTER 8', title: '森の守護者', bgClass: 'chapter-bg-9',
        desc: '自然を愛する戦士アレクスとの出会い。',
        unlocked: false, difficulty: 5, scoreTarget: 10000, moveLimit: null,
        rewards: { coins: 4000, xp: 800, gems: 80 },
        scenes: [
            { speaker: 'ally2', text: 'この森を汚す者は...許さない。' },
            { speaker: 'hero', text: '誤解だ！僕たちは影の王を追っている！' },
            { speaker: 'ally2', text: '...影の王を？ならば、その実力を見せてもらおう。' }
        ]
    },
    {
        id: 10, number: 'CHAPTER 9', title: '大地の試練', bgClass: 'chapter-bg-6',
        desc: 'ゴーレムとの激闘。',
        unlocked: false, difficulty: 6, scoreTarget: 12000, moveLimit: 40,
        rewards: { coins: 5000, xp: 1000, gems: 100 },
        scenes: [
            { speaker: 'boss1', text: 'グオオオオ！！', emotion: 'angry' },
            { speaker: 'mentor', text: '大地の守護者・ゴーレムじゃ！' },
            { speaker: 'hero', text: '止まってくれ！僕たちは敵じゃない！' },
            { speaker: 'boss1', text: 'イシノ...ユルシヲ...モトメヨ...' }
        ]
    },
    // Chapters 11-20
    ...Array.from({length: 10}, (_, i) => ({
        id: 11 + i, number: `CHAPTER ${10 + i}`,
        title: ['古の遺跡', '謎の商人', '炎の山', '氷の洞窟', '天空の塔', '深淵の海', '砂漠の幻影', '雷鳴の平原', '虹の彼方', '黄昏の街'][i],
        bgClass: `chapter-bg-${(i % 10) + 1}`,
        desc: '次なる試練が主人公を待ち受ける。',
        unlocked: false, difficulty: 6 + Math.floor(i / 3),
        scoreTarget: 13000 + i * 2000, moveLimit: 40 - i,
        rewards: { coins: 5000 + i * 500, xp: 1000 + i * 100, gems: 100 + i * 20 },
        scenes: [
            { speaker: 'hero', text: 'また新たな試練だな...' },
            { speaker: 'ally', text: '一つ一つ乗り越えていきましょう。' },
            { speaker: 'mentor', text: 'その意気じゃ、勇者よ！' }
        ]
    })),
    // Chapters 21-30 (中盤)
    ...Array.from({length: 10}, (_, i) => ({
        id: 21 + i, number: `CHAPTER ${20 + i}`,
        title: ['闇の侵攻', '仲間の裏切り', '真実の目', '絶望の淵', '希望の光', '記憶の断片', '封印の解放', '最後の砦', '決意の時', '運命の選択'][i],
        bgClass: `chapter-bg-${(i % 10) + 1}`,
        desc: '物語は中盤へ。重大な決断が迫る。',
        unlocked: false, difficulty: 7 + Math.floor(i / 3),
        scoreTarget: 35000 + i * 3000, moveLimit: 35 - Math.floor(i / 2),
        rewards: { coins: 10000 + i * 1000, xp: 2000 + i * 200, gems: 200 + i * 30 },
        scenes: [
            { speaker: 'villain', text: 'お前の終わりだ、勇者よ...' },
            { speaker: 'hero', text: 'まだ戦える！諦めない！' },
            { speaker: 'rival', text: '加勢するぞ、ライバル！' }
        ]
    })),
    // Chapters 31-40
    ...Array.from({length: 10}, (_, i) => ({
        id: 31 + i, number: `CHAPTER ${30 + i}`,
        title: ['炎の試練', '氷の牢獄', '風の審判', '雷の裁き', '光の覚醒', '闇の解放', '時の終わり', '空間の歪み', '次元の裂け目', '宿命の対決'][i],
        bgClass: `chapter-bg-${(i % 10) + 1}`,
        desc: '物語は佳境へ。最終決戦への扉が開く。',
        unlocked: false, difficulty: 8 + Math.floor(i / 3),
        scoreTarget: 70000 + i * 5000, moveLimit: 30 - Math.floor(i / 2),
        rewards: { coins: 20000 + i * 2000, xp: 4000 + i * 400, gems: 400 + i * 50 },
        scenes: [
            { speaker: 'mentor', text: 'ここまで来たか...よくやったのう。' },
            { speaker: 'hero', text: '先生、僕はもう大丈夫です。' },
            { speaker: 'mentor', text: 'うむ、頼もしくなったものじゃ。' }
        ]
    })),
    // Chapters 41-49
    ...Array.from({length: 9}, (_, i) => ({
        id: 41 + i, number: `CHAPTER ${40 + i}`,
        title: ['ドラゴンの咆哮', '不死鳥の復活', '大魔王の影', '最後の希望', '仲間との絆', '光と闇の戦い', '世界の運命', '覚醒', '全ての始まり'][i],
        bgClass: `chapter-bg-${(i % 10) + 1}`,
        desc: '物語のクライマックスが近づく。',
        unlocked: false, difficulty: 9 + Math.floor(i / 2),
        scoreTarget: 130000 + i * 10000, moveLimit: 25 - Math.floor(i / 3),
        rewards: { coins: 50000 + i * 5000, xp: 10000 + i * 1000, gems: 1000 + i * 100 },
        scenes: [
            { speaker: 'boss2', text: 'ガァァァァ！我は炎の王！', emotion: 'angry' },
            { speaker: 'hero', text: 'たとえ炎の王でも、倒してみせる！' },
            { speaker: 'ally', text: '一緒に戦うわ。' }
        ]
    })),
    // Final chapter
    {
        id: 50, number: 'FINAL', title: '真の戦い', bgClass: 'chapter-bg-10',
        desc: 'すべての終わりにして、新たな始まり。影の王との最終決戦。',
        unlocked: false, difficulty: 10,
        scoreTarget: 500000, moveLimit: 40,
        rewards: { coins: 500000, xp: 100000, gems: 10000, item: { id: 'phoenix', amount: 5 }, unlock: 'ending' },
        scenes: [
            { speaker: 'villain', text: 'ついに...我が領域まで来たか、勇者よ。', emotion: 'serious' },
            { speaker: 'hero', text: '影の王、ついにこの時が来た。' },
            { speaker: 'villain', text: 'ここまで成長するとはな...だが、我に勝てるわけがない！' },
            { speaker: 'mentor', text: '勇者よ、お前の力を信じておるぞ！' },
            { speaker: 'ally', text: '月が導いた運命。今、果たす時よ。' },
            { speaker: 'rival', text: '俺のライバルは、俺が認めた男だけだ！勝て！' },
            { speaker: 'ally2', text: '大地も森も、お前を応援している。' },
            { speaker: 'hero', text: 'みんな...ありがとう。行くぞ、影の王！' },
            { speaker: 'villain', text: 'フン、ではこの世界を賭けて――決着をつけよう！' }
        ]
    }
];

// Post-battle scenes for chapter 50
const BB_ENDING = {
    scenes: [
        { speaker: 'villain', text: 'ま...まさか、私が...敗れるとは...' },
        { speaker: 'hero', text: '世界は...戻るんだな。' },
        { speaker: 'mentor', text: 'よくやった、勇者よ。お前は真のマスターとなった。' },
        { speaker: 'narrator', text: '影の王は光に包まれて消えていった――' },
        { speaker: 'narrator', text: '世界に再び平和が戻り、人々は笑顔を取り戻した。' },
        { speaker: 'hero', text: 'これで...終わりなのか？' },
        { speaker: 'mentor', text: 'いや、これは始まりじゃ。新たな冒険の。' },
        { speaker: 'narrator', text: '―― FIN ――' },
        { speaker: 'narrator', text: 'ご覧いただきありがとうございました。' }
    ]
};
