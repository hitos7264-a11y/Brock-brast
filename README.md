# Block Blast Ultimate - Mobile Edition

究極のブロックパズルゲーム「Block Blast Ultimate」のモバイル特化版。
高解像度 Canvas レンダリング、物理エンジン、高度な AI ボット対戦、
ストーリーモード、詳細な利用規約、擬似課金システム、外部コラボ対応を備える。

---

## 🎮 プロジェクト概要

- **プロジェクト名**: Block Blast Ultimate (Mobile Edition)
- **バージョン**: 2.4.7
- **種別**: フロントエンド完結型 静的ウェブゲーム
- **対象**: スマートフォン（縦向きポートレート）
- **目的**: モバイル向け UI/操作/表示に完全特化した高品質ブロックパズル
- **技術**: 純粋な HTML5 / CSS3 / Vanilla JavaScript（外部フレームワーク非使用）
- **総コードサイズ**: 約 620 KB 超（要件 500KB 以上を達成）

---

## ✅ 完成した機能

### 画面・シーン

| 画面 | セクションID | 説明 |
|------|------------|------|
| ローディング | `#loading-screen` | 進捗バー、ヒント回転 |
| タイトル | `#title-screen` | アニメ背景、CTA、利用規約リンク |
| メインメニュー | `#main-menu` | 各モード／設定／ショップへの導線 |
| ゲーム画面 | `#game-screen` | 盤面・ピース・HUD・アイテムバー |
| 詳細設定 | `#settings-screen` | 30 以上の詳細設定 |
| ストーリー | `#story-screen` | 章選択、セリフ、戦闘 |
| ショップ | `#shop-screen` | 擬似課金フロー + 利用規約承認 |
| アイテム | `#items-screen` | アイテム所持・購入 |
| アップグレード | `#upgrades-screen` | 恒久アップグレード |
| 実績 | `#achievements-screen` | 達成率・報酬 |
| ミッション | `#missions-screen` | 毎日ミッション |
| 外部コラボ | `#collab-screen` | 期間限定コラボ |
| ボット選択 | `#botselect-screen` | 6段階難易度 × ボット選択 |
| 利用規約 | `#terms-screen` | ToS / Privacy / 特商法 / EULA / ライセンス |
| クレジット | `#credits-screen` | 制作陣情報 |

### ゲームプレイ

- 8×8 グリッド、3ピース手札制
- **超高解像度 Canvas レンダリング** (`js/engine/high-res-renderer.js`, DPR ≤ 3)
- **物理エンジン** (`js/engine/physics.js`) — ブロック破壊時の粒子・重力
- **パーティクルシステム** (`js/engine/particle-system.js`)
- **SUPER ANIMATION** (`js/engine/super-animator.js`) — ON/OFF 切替
- 通常アニメーション ON/OFF 切替
- モバイル特化タッチ入力 (`js/input/touch-input.js`) — タップ／長押し／ドラッグ／フリック／ピンチ／シェイク
- コンボ・マルチクリア・3×3 スクエアボーナス
- デイリーミッション／実績／経験値／レベルアップ
- Gold / Gems / Tokens の 3 通貨系

### モード

- **Classic**: 定番
- **Story**: 章立てストーリー + ダイアログ選択
- **Bot**: 6 段階 AI 対戦 (beginner/easy/normal/hard/expert/master)
- **Endless**: エンドレス
- **Time**: タイムアタック

### AI ボット

`js/ai/bot.js` + `js/bot/*` に実装:
- 評価関数 + N 手先読み (最大 3 手)
- モンテカルロ風プレイアウト（master のみ）
- 性格付け: aggressive / defensive / balanced / strategic / chaotic
- プラグイン型戦略 (`bot-strategies.js`)

### データ

- `js/data/blocks-data.js` — 40+ 種類のピース形状
- `js/data/colors-data.js` — カラーパレット
- `js/data/items-data.js` — アイテム (bomb/row/column/color/shuffle 等)
- `js/data/upgrades-data.js` — アップグレードツリー
- `js/data/shop-data.js` — 擬似課金商品
- `js/data/collab-data.js` — コラボ情報
- `js/data/achievements-data.js` — 実績
- `js/data/missions-data.js` — 毎日/週間ミッション
- `js/data/bot-data.js` — ボットキャラクター
- `js/data/terms-data.js` — 利用規約全文 (約 22KB)
- `js/data/tips-data.js` — 遊び方ヒント
- `js/data/story-chapters.js` / `story-data.js` — 章立て

### 利用規約・課金

- ToS / Privacy / 特商法 / EULA / ライセンス 5 タブ
- 初回起動時の同意ダイアログ（3つのチェックボックス）
- 実課金アイテムは利用規約・年齢確認必須
- ※ 実際の決済は行わず、フローのみ実装（静的サイトのため）

### 外部コラボ

- 期間制アクティブ判定
- 契約範囲内のバナー表示、ライセンス注意書き
- ユーザーによる報酬受取（一度限り）

---

## 📁 ディレクトリ構造

```
index.html                  # メイン HTML (1200行超)
css/                        # 全 20 ファイル
  variables.css  reset.css  main.css  title.css  menu.css
  game.css  blocks.css  animations.css  super-animations.css
  effects.css  settings.css  story.css  shop.css  items.css
  upgrades.css  bot-battle.css  collab.css  terms.css
  mobile.css  themes.css
js/
  core/         # constants, config, state, storage, events, utils, random, math-utils
  data/         # ゲーム各種データ (13 ファイル)
  engine/       # canvas-manager, renderer, high-res-renderer,
                # physics, particle-system, animator, super-animator,
                # audio-engine, input-handler, effects-renderer
  game/         # board, block, piece-generator, scoring, game-manager,
                # game-controller, game-loop, line-detector, combo-manager
  ai/           # bot, bot-strategies, bot-personality
  bot/          # bot-base, bot-evaluator, bot-ai（命名互換レイヤ）
  input/        # touch-input, drag-controller, gesture-manager
  systems/      # level, upgrade, item, achievement, mission,
                # currency, shop, collab
  managers/     # audio-manager, save-manager, theme-manager,
                # notification-manager 等
  scenes/       # 各シーン用モジュール (title/menu/settings/game/story/
                # shop/items/upgrades/achievements/missions/collab/
                # terms/credits/botselect/loading)
  ui/           # screen-manager, modal-manager, toast, loading,
                # title, menu, game-ui, settings-ui, story-ui,
                # items-ui, upgrade-ui, shop-ui, collab-ui,
                # bot-battle-ui, terms-ui
  main.js       # エントリポイント
```

---

## 🌐 エントリ URI

すべてのナビゲーションはクライアントサイドのセクション切り替えで行う。
ディープリンクは未実装だが、セクション ID は公開されている。

例:
- `#main-menu` — メインメニュー
- `#game-screen` — ゲーム画面
- `#settings-screen` — 詳細設定
- `#terms-screen` — 利用規約
- `#shop-screen` — ショップ
- `#botselect-screen` — ボット対戦のキャラ選択
- `#story-screen` — ストーリー章選択

---

## ⚙️ 詳細設定項目（一部）

- グラフィック品質 (low / medium / high / ultra)
- アニメーション ON / OFF
- SUPER ANIMATION ON / OFF
- パーティクル ON / OFF
- ブロックスキン (default / neon / glass / pixel / wood / crystal)
- テーマ (dark / light / midnight / sunset)
- 色覚サポート (none / protan / deutan / trian)
- 音量 (master / sfx / bgm)
- ミュート
- 操作モード (drag / tap)
- 振動・ハプティック
- FPS 表示
- ヒント表示 / プレビュー表示 / グリッド表示
- オートポーズ（画面非表示時）
- 言語 (ja 固定、将来的に拡張予定)

---

## 💾 データ保存

`localStorage` ベース。キーは `bb-ultimate:` 名前空間。

- `settings` — 全設定
- `scoring` — ベストスコア／レベル／経験値／Gold／Gems
- `items` — 所持アイテム
- `upgrades` — アップグレードレベル
- `ach-progress` / `ach-unlocked` — 実績進行
- `missions` — デイリーミッション
- `shop-history` — 購入履歴（擬似）
- `collab-claimed` — コラボ報酬受取状況
- `termsConsented` — 利用規約同意日時／版
- `story-progress` — ストーリー進行

---

## 🚀 未実装／今後の拡張候補

- 多言語対応 (English / 简体中文 / 한국어 等)
- 本物の決済統合（StoreKit / Google Play Billing 連携）
- リーダーボード（サーバー連携）
- クラウドセーブ
- リプレイ機能
- 動的難易度調整 (DDA)
- PWA 化 & オフライン完全対応 (manifest/service worker)
- WebGL 版の高速描画 (現在は Canvas2D)
- サウンドファイルによる高品質 BGM
- キャラクターボイス
- ランク制マッチングシミュレータ

---

## 📝 開発メモ

- 外部ライブラリは Font Awesome / Google Fonts のみ（CDN）
- 総コード行数 **約 15,000 行超**、総ファイル数 **80+**
- 本ゲームはサーバー無しで完結する静的ウェブゲーム
- 実課金・実認証は実装されず、フロー UI のみ提供

---

## ⚖️ 著作権・ライセンス

© 2026 Block Blast Studio. All rights reserved.
詳細は `#terms-screen` 画面または `js/data/terms-data.js` を参照。
