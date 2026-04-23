/* =========================================================================
 * Block Blast Mobile Ultimate — Settings Scene
 * -------------------------------------------------------------------------
 * 詳細設定画面。タブ式で以下を含む:
 *   1. 一般 (言語、振動、通知、ハプティクス、ガイド表示)
 *   2. グラフィック (高解像度レンダリング、影、光、ポストプロセス)
 *   3. ブロックグラフィック (テーマ、エッジ、素材、境界線)
 *   4. アニメーション (ON/OFF、SUPER ANIMATION、速度)
 *   5. サウンド (BGM、SE、ボイス、ボリューム、EQ)
 *   6. コントロール (ドラッグ感度、リフトオフセット、タッチサイズ)
 *   7. ゲームプレイ (難易度、ヒント、オートセーブ、プレビュー)
 *   8. アカウント / 課金 (購入履歴、復元、言語切替、規約)
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    const TABS = [
        { id: 'general',   label: '一般' },
        { id: 'graphics',  label: 'グラフィック' },
        { id: 'blocks',    label: 'ブロック' },
        { id: 'animation', label: 'アニメ' },
        { id: 'sound',     label: 'サウンド' },
        { id: 'control',   label: '操作' },
        { id: 'gameplay',  label: 'ゲームプレイ' },
        { id: 'account',   label: 'アカウント' },
    ];

    class SettingsScene extends BB.BaseScene {
        constructor(el, app) {
            super('settings', el);
            this.app = app;
            this.config = app.config;
            this.currentTab = 'general';
            this._build();
        }

        _build() {
            this.el.innerHTML = `
                <header class="settings-header">
                    <button class="btn-ghost" data-back>← 戻る</button>
                    <h2>詳細設定</h2>
                    <button class="btn-ghost" data-action="save">保存</button>
                </header>
                <nav class="settings-tabs">
                    ${TABS.map(t => `<button class="settings-tab" data-tab="${t.id}">${t.label}</button>`).join('')}
                </nav>
                <section class="settings-body" data-settings-body></section>
            `;
            this.el.querySelector('[data-back]').addEventListener('click', () => this._sm.back());
            this.el.querySelector('[data-action="save"]').addEventListener('click', () => this._save());
            this.el.querySelectorAll('[data-tab]').forEach(b => {
                b.addEventListener('click', () => this._setTab(b.getAttribute('data-tab')));
            });
            this.body = this.el.querySelector('[data-settings-body]');
        }

        enter() {
            this._setTab('general');
        }

        _setTab(id) {
            this.currentTab = id;
            this.el.querySelectorAll('.settings-tab').forEach(t => {
                t.classList.toggle('active', t.getAttribute('data-tab') === id);
            });
            this._render();
        }

        _render() {
            const html = this['_render_' + this.currentTab]();
            this.body.innerHTML = html;
            this.body.querySelectorAll('[data-toggle]').forEach(el => {
                el.addEventListener('click', () => {
                    const key = el.getAttribute('data-toggle');
                    this._toggle(key);
                    el.classList.toggle('on', this._get(key));
                });
            });
            this.body.querySelectorAll('[data-slider]').forEach(el => {
                el.addEventListener('input', () => {
                    const key = el.getAttribute('data-slider');
                    this._set(key, parseFloat(el.value));
                });
            });
            this.body.querySelectorAll('[data-select]').forEach(el => {
                el.addEventListener('change', () => {
                    const key = el.getAttribute('data-select');
                    this._set(key, el.value);
                });
            });
        }

        _row(label, control, help) {
            return `
                <div class="settings-row">
                    <div class="settings-label">
                        <div class="label-main">${label}</div>
                        ${help ? `<div class="label-help">${help}</div>` : ''}
                    </div>
                    <div class="settings-control">${control}</div>
                </div>
            `;
        }

        _toggleHTML(key) {
            const on = this._get(key);
            return `<button class="toggle-sw ${on ? 'on' : ''}" data-toggle="${key}"><span class="knob"></span></button>`;
        }

        _sliderHTML(key, min, max, step) {
            const v = this._get(key);
            return `<input type="range" class="slider" min="${min}" max="${max}" step="${step || 1}" value="${v}" data-slider="${key}"/>
                    <span class="slider-val">${v}</span>`;
        }

        _selectHTML(key, options) {
            const v = this._get(key);
            return `<select class="select" data-select="${key}">
                ${options.map(o => `<option value="${o.value}" ${v === o.value ? 'selected' : ''}>${o.label}</option>`).join('')}
            </select>`;
        }

        _render_general() {
            return `
                ${this._row('言語', this._selectHTML('language', [
                    { value: 'ja', label: '日本語' },
                    { value: 'en', label: 'English' },
                    { value: 'zh', label: '中文' },
                    { value: 'ko', label: '한국어' },
                ]))}
                ${this._row('触覚フィードバック', this._toggleHTML('haptic'), 'タップ時に端末を軽く振動させます')}
                ${this._row('通知', this._toggleHTML('notifications'), 'デイリーリセットや報酬通知を表示')}
                ${this._row('ゲーム内チュートリアル', this._toggleHTML('tutorial'))}
                ${this._row('ヒント自動表示', this._toggleHTML('autoHint'), '一定時間操作がないとヒントを表示')}
                ${this._row('自動セーブ', this._toggleHTML('autosave'))}
                ${this._row('テーマ', this._selectHTML('theme', [
                    { value: 'dark', label: 'ダーク' },
                    { value: 'light', label: 'ライト' },
                    { value: 'neon', label: 'ネオン' },
                    { value: 'pastel', label: 'パステル' },
                    { value: 'classic', label: 'クラシック' },
                ]))}
            `;
        }

        _render_graphics() {
            return `
                ${this._row('高解像度レンダリング', this._toggleHTML('highRes'), '端末の DPR を最大限活用（要: GPU 性能）')}
                ${this._row('3Dシェーディング', this._toggleHTML('gfx3D'), '立体的な陰影をブロックに付加')}
                ${this._row('影の描画', this._toggleHTML('shadows'))}
                ${this._row('反射ハイライト', this._toggleHTML('specular'))}
                ${this._row('パーティクル量', this._sliderHTML('particleLevel', 0, 3, 1), '0=OFF, 3=最大')}
                ${this._row('ポストエフェクト (ブルーム)', this._toggleHTML('bloom'))}
                ${this._row('アンビエント光', this._sliderHTML('ambient', 0, 100, 1))}
                ${this._row('フレームレート上限', this._selectHTML('fpsCap', [
                    { value: '30', label: '30 FPS' },
                    { value: '60', label: '60 FPS' },
                    { value: '120', label: '120 FPS' },
                    { value: 'auto', label: 'AUTO' },
                ]))}
            `;
        }

        _render_blocks() {
            return `
                ${this._row('ブロックスタイル', this._selectHTML('blockStyle', [
                    { value: 'gem',     label: 'ジェム (光沢)' },
                    { value: 'woodcut', label: 'ウッドカット' },
                    { value: 'neon',    label: 'ネオンライン' },
                    { value: 'flat',    label: 'フラット' },
                    { value: 'crystal', label: 'クリスタル' },
                    { value: 'chrome',  label: 'クロム' },
                    { value: 'pixel',   label: 'ピクセル' },
                    { value: 'origami', label: '折り紙' },
                ]))}
                ${this._row('ブロックエッジ', this._sliderHTML('blockEdge', 0, 10, 1))}
                ${this._row('カラーパレット', this._selectHTML('palette', [
                    { value: 'rainbow', label: 'レインボー' },
                    { value: 'pastel',  label: 'パステル' },
                    { value: 'sunset',  label: 'サンセット' },
                    { value: 'ocean',   label: 'オーシャン' },
                    { value: 'forest',  label: 'フォレスト' },
                    { value: 'mono',    label: 'モノクロ' },
                ]))}
                ${this._row('グリッド線', this._toggleHTML('grid'))}
                ${this._row('セルの丸み', this._sliderHTML('cellRadius', 0, 24, 1))}
                ${this._row('配置時フラッシュ', this._toggleHTML('placeFlash'))}
                ${this._row('色覚サポート (パターン付与)', this._toggleHTML('colorblind'))}
            `;
        }

        _render_animation() {
            return `
                ${this._row('アニメーション', this._toggleHTML('animations'), 'OFF にするとすべての動きが止まり、処理が軽くなります')}
                ${this._row('SUPER ANIMATION', this._toggleHTML('superAnimation'), '大技時に追加の過剰演出を発生させます（高負荷）')}
                ${this._row('画面シェイク', this._toggleHTML('screenShake'))}
                ${this._row('アニメ速度', this._sliderHTML('animSpeed', 0.5, 2.0, 0.1))}
                ${this._row('ピース浮き上がり演出', this._toggleHTML('liftAnim'))}
                ${this._row('ライン消滅波形', this._selectHTML('clearPattern', [
                    { value: 'sweep',   label: 'スウィープ' },
                    { value: 'radial',  label: '放射状' },
                    { value: 'spark',   label: 'スパーク' },
                    { value: 'shatter', label: '破砕' },
                    { value: 'firework',label: 'ファイアワーク' },
                ]))}
                ${this._row('コンボチェイン演出', this._toggleHTML('comboFx'))}
            `;
        }

        _render_sound() {
            return `
                ${this._row('マスターボリューム', this._sliderHTML('volMaster', 0, 100, 1))}
                ${this._row('BGM', this._sliderHTML('volBgm', 0, 100, 1))}
                ${this._row('効果音', this._sliderHTML('volSe', 0, 100, 1))}
                ${this._row('ボイス', this._sliderHTML('volVoice', 0, 100, 1))}
                ${this._row('サイレントモード', this._toggleHTML('silent'))}
                ${this._row('ミュージックトラック', this._selectHTML('musicTrack', [
                    { value: 'auto',    label: 'オート' },
                    { value: 'chill',   label: 'チル' },
                    { value: 'epic',    label: 'エピック' },
                    { value: 'retro',   label: 'レトロ' },
                    { value: 'jazz',    label: 'ジャズ' },
                    { value: 'none',    label: '無音' },
                ]))}
            `;
        }

        _render_control() {
            return `
                ${this._row('ドラッグ感度', this._sliderHTML('dragThreshold', 2, 20, 1))}
                ${this._row('指からピースを浮かせる高さ', this._sliderHTML('liftOffset', -80, 0, 5))}
                ${this._row('タッチターゲット拡大', this._toggleHTML('bigTouch'))}
                ${this._row('左利きモード', this._toggleHTML('leftHanded'))}
                ${this._row('画面回転ロック', this._toggleHTML('lockOrientation'))}
                ${this._row('ジェスチャー (3本指タップでメニュー)', this._toggleHTML('gestureMenu'))}
                ${this._row('ダブルタップでピース回転', this._toggleHTML('doubleTapRotate'))}
            `;
        }

        _render_gameplay() {
            return `
                ${this._row('デフォルト難易度', this._selectHTML('difficulty', [
                    { value: 'easy',   label: 'イージー' },
                    { value: 'normal', label: 'ノーマル' },
                    { value: 'hard',   label: 'ハード' },
                    { value: 'expert', label: 'エキスパート' },
                    { value: 'master', label: 'マスター' },
                ]))}
                ${this._row('プレビュー表示', this._toggleHTML('preview'))}
                ${this._row('配置不可ピースをハイライト', this._toggleHTML('highlightDead'))}
                ${this._row('ゴーストピース', this._toggleHTML('ghost'))}
                ${this._row('自動シャッフル (詰み検知)', this._toggleHTML('autoShuffle'))}
                ${this._row('コンボ継続時間', this._sliderHTML('comboHold', 0, 10, 1))}
                ${this._row('アイテム自動使用', this._toggleHTML('autoItem'))}
                ${this._row('ターン制限', this._selectHTML('turnLimit', [
                    { value: 'none', label: 'なし' },
                    { value: '50',   label: '50手' },
                    { value: '100',  label: '100手' },
                    { value: '200',  label: '200手' },
                ]))}
            `;
        }

        _render_account() {
            return `
                ${this._row('プレイヤー名', `<input class="input" type="text" data-select="name" value="${this._get('name') || 'Player'}"/>`)}
                ${this._row('購入履歴を復元', `<button class="btn btn-ghost" data-action="restore">復元する</button>`)}
                ${this._row('データリセット', `<button class="btn btn-danger" data-action="reset">すべてを初期化</button>`)}
                ${this._row('利用規約', `<button class="btn btn-ghost" data-action="terms">表示</button>`)}
                ${this._row('プライバシーポリシー', `<button class="btn btn-ghost" data-action="privacy">表示</button>`)}
                ${this._row('ライセンス表示', `<button class="btn btn-ghost" data-action="licenses">表示</button>`)}
                ${this._row('サポートへのお問い合わせ', `<button class="btn btn-ghost" data-action="support">送信</button>`)}
            `;
        }

        _get(key) { return this.config && this.config.get ? this.config.get(key) : undefined; }
        _set(key, v) { if (this.config && this.config.set) this.config.set(key, v); }
        _toggle(key) { const v = this._get(key); this._set(key, !v); }

        _save() {
            if (this.config && this.config.persist) this.config.persist();
            if (this.app.ui) this.app.ui.toast('設定を保存しました', { type: 'success' });
        }
    }

    BB.SettingsScene = SettingsScene;
})(window);
