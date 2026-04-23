/* =========================================================================
 * Block Blast Mobile Ultimate — Bot Personality Profiles
 * -------------------------------------------------------------------------
 * 対戦相手として 15 体のキャラクタープロフィールを定義。
 * ゲーム中のセリフ、難易度、戦略、見た目（アバター識別子）を含む。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    const PROFILES = [
        { id: 'cuby',    name: 'Cuby',    level: 'beginner', strategy: 'line-hunter',     color: '#FF7A7A', quote: 'よろしくね！ まだまだ始めたばっかりなんだ。' },
        { id: 'pixel',   name: 'Pixel',   level: 'easy',     strategy: 'space-keeper',    color: '#7AC8FF', quote: 'スペースは大事、って覚えたところ。' },
        { id: 'tetra',   name: 'Tetra',   level: 'easy',     strategy: 'corner-packer',   color: '#B07AFF', quote: '四隅から埋めるのが好き。' },
        { id: 'lumen',   name: 'Lumen',   level: 'normal',   strategy: 'combo-builder',   color: '#FFD67A', quote: 'コンボつなげるの、気持ちいいよね。' },
        { id: 'rook',    name: 'Rook',    level: 'normal',   strategy: 'aggressive-speed',color: '#7AFFB5', quote: '大きいやつから置くタイプ。' },
        { id: 'mage',    name: 'Mage',    level: 'normal',   strategy: 'isolation-averse',color: '#FF7AD8', quote: '孤立セルが見えると落ち着かない…。' },
        { id: 'spark',   name: 'Spark',   level: 'hard',     strategy: 'combo-builder',   color: '#FFAA5A', quote: 'フルコンボ、狙っていくよ。' },
        { id: 'nova',    name: 'Nova',    level: 'hard',     strategy: 'line-hunter',     color: '#5AE6FF', quote: '一直線に、ラインを消し去る。' },
        { id: 'zento',   name: 'Zento',   level: 'hard',     strategy: 'space-keeper',    color: '#C0C0FF', quote: '余白こそが、設計の要。' },
        { id: 'raku',    name: 'Raku',    level: 'expert',   strategy: 'chaotic-genius',  color: '#FF5A8A', quote: 'さて、今日はどんな手にしようかな。' },
        { id: 'jade',    name: 'Jade',    level: 'expert',   strategy: 'corner-packer',   color: '#5AFF9A', quote: '隅から崩すのが、私の流儀。' },
        { id: 'kyros',   name: 'Kyros',   level: 'expert',   strategy: 'aggressive-speed',color: '#FF9A5A', quote: 'スピードこそ力だ。' },
        { id: 'miko',    name: 'Miko',    level: 'master',   strategy: 'combo-builder',   color: '#FFD45A', quote: 'フルコンボ、一緒に目指さない？' },
        { id: 'oz',      name: 'Oz',      level: 'master',   strategy: 'isolation-averse',color: '#5A5AFF', quote: '無駄なき盤面を、私は愛する。' },
        { id: 'rin',     name: 'Rin',     level: 'master',   strategy: 'chaotic-genius',  color: '#FF5AFF', quote: '…勝負は、最後の 1 手まで。' },
    ];

    BB.BOT_PROFILES = PROFILES;
})(window);
