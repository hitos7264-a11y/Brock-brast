/* =========================================================================
 * Settings UI — 詳細設定画面の挙動
 * -------------------------------------------------------------------------
 * 画面内のトグル・スライダを storage と同期し、game / renderer / audio に
 * 適用する。
 *  - グラフィック品質 (low / medium / high / ultra)
 *  - アニメーション ON/OFF
 *  - SUPER ANIMATION ON/OFF
 *  - 振動 ON/OFF
 *  - 音量 (master / sfx / bgm)
 *  - 色覚サポート (none / protan / deutan / trian)
 *  - ブロックスキン (default / neon / glass / pixel / wood / crystal)
 *  - 操作モード (drag / tap)
 *  - ハプティック
 *  - FPS 表示
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    const DEFAULTS = {
        graphicsQuality: 'high',
        animations: true,
        superAnimations: true,
        particles: true,
        showFps: false,
        controlMode: 'drag',
        haptics: true,
        vibration: true,
        reduceMotion: false,
        colorBlindMode: 'none',
        blockSkin: 'default',
        theme: 'dark',
        volumeMaster: 0.8,
        volumeSfx: 0.9,
        volumeBgm: 0.5,
        muted: false,
        showGrid: true,
        showHints: true,
        showPreview: true,
        autoPauseOnBlur: true,
        language: 'ja',
    };

    class SettingsUI {
        constructor(storage, audio, renderer, game) {
            this.storage = storage;
            this.audio = audio;
            this.renderer = renderer;
            this.game = game;
            this.settings = Object.assign({}, DEFAULTS, storage ? storage.load('settings', {}) : {});
            this.listeners = [];
            this._bind();
            this._applyAll();
        }

        on(event, fn) { this.listeners.push({ event, fn }); }

        _emit(event, payload) {
            for (const l of this.listeners) if (l.event === event) try { l.fn(payload); } catch (e) { console.error(e); }
        }

        get(key) { return this.settings[key]; }

        set(key, value) {
            this.settings[key] = value;
            if (this.storage) this.storage.save('settings', this.settings);
            this._apply(key, value);
            this._emit('change', { key, value });
        }

        _apply(key, value) {
            switch (key) {
                case 'volumeMaster': this.audio && this.audio.setVolume && this.audio.setVolume('master', value); break;
                case 'volumeSfx': this.audio && this.audio.setVolume && this.audio.setVolume('sfx', value); break;
                case 'volumeBgm': this.audio && this.audio.setVolume && this.audio.setVolume('bgm', value); break;
                case 'muted': this.audio && this.audio.setMuted && this.audio.setMuted(value); break;
                case 'theme':
                    document.body.setAttribute('data-theme', value);
                    break;
                case 'blockSkin':
                    document.body.setAttribute('data-skin', value);
                    break;
                case 'colorBlindMode':
                    document.body.setAttribute('data-cb', value);
                    break;
                case 'animations':
                    document.body.classList.toggle('no-animations', !value);
                    break;
                case 'superAnimations':
                    document.body.classList.toggle('super-anim-on', value);
                    break;
                case 'graphicsQuality':
                    document.body.setAttribute('data-quality', value);
                    if (this.renderer && this.renderer.setQuality) this.renderer.setQuality(value);
                    break;
                case 'showFps':
                    const fps = document.getElementById('fps-display');
                    if (fps) fps.style.display = value ? 'block' : 'none';
                    break;
                case 'showGrid':
                    document.body.classList.toggle('hide-grid', !value);
                    break;
            }
        }

        _applyAll() {
            for (const k of Object.keys(this.settings)) this._apply(k, this.settings[k]);
        }

        _bind() {
            // data-setting="key" / data-setting-type="toggle|slider|radio|select"
            const syncEl = (el) => {
                const key = el.getAttribute('data-setting');
                const type = el.getAttribute('data-setting-type') || 'toggle';
                if (!(key in this.settings)) return;
                if (type === 'toggle') {
                    el.checked = !!this.settings[key];
                    el.addEventListener('change', () => this.set(key, el.checked));
                } else if (type === 'slider') {
                    el.value = this.settings[key];
                    el.addEventListener('input', () => this.set(key, parseFloat(el.value)));
                } else if (type === 'select') {
                    el.value = this.settings[key];
                    el.addEventListener('change', () => this.set(key, el.value));
                } else if (type === 'radio') {
                    if (el.value === String(this.settings[key])) el.checked = true;
                    el.addEventListener('change', () => { if (el.checked) this.set(key, el.value); });
                }
            };
            document.querySelectorAll('[data-setting]').forEach(syncEl);
            this._bindLegacySettings();

            const resetBtn = document.getElementById('settings-reset-btn');
            if (resetBtn) resetBtn.addEventListener('click', () => {
                this.settings = Object.assign({}, DEFAULTS);
                this.storage && this.storage.save('settings', this.settings);
                this._applyAll();
                this._syncUI();
            });
        }

        _bindLegacySettings() {
            const toggle = (id, key) => {
                const el = document.getElementById(id);
                if (!el || !(key in this.settings)) return;
                el.checked = !!this.settings[key];
                el.addEventListener('change', () => this.set(key, !!el.checked));
            };
            const range = (id, key, mapIn, mapOut) => {
                const el = document.getElementById(id);
                if (!el || !(key in this.settings)) return;
                const toInput = mapIn || (v => v);
                const fromInput = mapOut || (v => v);
                el.value = String(toInput(this.settings[key]));
                el.addEventListener('input', () => this.set(key, fromInput(el.value)));
            };
            const valueText = (id, fn) => {
                const el = document.getElementById(id);
                if (!el) return;
                this.on('change', ({ key, value }) => {
                    const t = fn(key, value);
                    if (t != null) el.textContent = t;
                });
            };

            // theme buttons
            document.querySelectorAll('.theme-btn[data-theme]').forEach(btn => {
                const theme = btn.dataset.theme;
                btn.classList.toggle('active', theme === this.settings.theme);
                btn.addEventListener('click', () => {
                    this.set('theme', theme);
                    document.querySelectorAll('.theme-btn[data-theme]').forEach(x => x.classList.toggle('active', x === btn));
                });
            });

            // graphics quality buttons
            document.querySelectorAll('.quality-btn[data-quality]').forEach(btn => {
                const q = btn.dataset.quality;
                btn.classList.toggle('active', q === this.settings.graphicsQuality);
                btn.addEventListener('click', () => {
                    this.set('graphicsQuality', q);
                    document.querySelectorAll('.quality-btn[data-quality]').forEach(x => x.classList.toggle('active', x === btn));
                });
            });

            // primary toggles present in current HTML
            toggle('setting-animation', 'animations');
            toggle('setting-super-animation', 'superAnimations');
            toggle('setting-particles', 'particles');
            toggle('setting-vibration', 'vibration');
            toggle('setting-fps-show', 'showFps');

            // volume sliders (0-100 <-> 0-1)
            range('setting-master-vol', 'volumeMaster', v => Math.round(v * 100), v => Math.max(0, Math.min(1, parseFloat(v) / 100)));
            range('setting-sfx-vol', 'volumeSfx', v => Math.round(v * 100), v => Math.max(0, Math.min(1, parseFloat(v) / 100)));
            range('setting-bgm-vol', 'volumeBgm', v => Math.round(v * 100), v => Math.max(0, Math.min(1, parseFloat(v) / 100)));

            // language
            const lang = document.getElementById('setting-language');
            if (lang) {
                lang.value = this.settings.language;
                lang.addEventListener('change', () => this.set('language', lang.value));
            }

            // readouts
            valueText('master-vol-value', (k, v) => k === 'volumeMaster' ? Math.round(v * 100) + '%' : null);
            valueText('sfx-vol-value', (k, v) => k === 'volumeSfx' ? Math.round(v * 100) + '%' : null);
            valueText('bgm-vol-value', (k, v) => k === 'volumeBgm' ? Math.round(v * 100) + '%' : null);
        }

        _syncUI() {
            document.querySelectorAll('[data-setting]').forEach(el => {
                const key = el.getAttribute('data-setting');
                const type = el.getAttribute('data-setting-type') || 'toggle';
                if (type === 'toggle') el.checked = !!this.settings[key];
                else if (type === 'slider') el.value = this.settings[key];
                else if (type === 'select') el.value = this.settings[key];
            });
        }
    }

    BB.SettingsUI = SettingsUI;
    BB.SETTINGS_DEFAULTS = DEFAULTS;
})(window);
