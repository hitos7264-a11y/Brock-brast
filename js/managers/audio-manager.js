/* =========================================================================
 * Block Blast Mobile Ultimate — Audio Manager
 * -------------------------------------------------------------------------
 * WebAudio を利用した効果音の生成 (簡易シンセ) と、BGM のループ再生。
 * サウンドファイルの URL を読み込まない軽量実装で、すべて合成音で再現する。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class AudioManager {
        constructor(config) {
            this.config = config;
            this.ctx = null;
            this.masterGain = null;
            this.bgmGain = null;
            this.sfxGain = null;
            this.enabled = true;
            this._bgmNodes = null;
            this._init = false;
        }

        init() {
            if (this._init) return;
            try {
                this.ctx = new (window.AudioContext || window.webkitAudioContext)();
                this.masterGain = this.ctx.createGain();
                this.bgmGain = this.ctx.createGain();
                this.sfxGain = this.ctx.createGain();
                this.bgmGain.connect(this.masterGain);
                this.sfxGain.connect(this.masterGain);
                this.masterGain.connect(this.ctx.destination);
                this._apply();
                this._init = true;
            } catch (e) {
                console.warn('Audio init error', e);
            }
        }

        _apply() {
            if (!this.config) return;
            const master = (this.config.get('volMaster') || 70) / 100;
            const bgm    = (this.config.get('volBgm')    || 60) / 100;
            const sfx    = (this.config.get('volSe')     || 80) / 100;
            if (this.masterGain) this.masterGain.gain.value = master;
            if (this.bgmGain)    this.bgmGain.gain.value    = bgm;
            if (this.sfxGain)    this.sfxGain.gain.value    = sfx;
        }

        resume() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); }

        playTone(freq, duration, type, gain) {
            if (!this._init) this.init();
            if (!this.ctx) return;
            this.resume();
            const o = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            o.type = type || 'sine';
            o.frequency.value = freq;
            g.gain.value = 0;
            g.gain.setValueAtTime(0, this.ctx.currentTime);
            g.gain.linearRampToValueAtTime(gain || 0.2, this.ctx.currentTime + 0.01);
            g.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + (duration || 0.2));
            o.connect(g);
            g.connect(this.sfxGain);
            o.start();
            o.stop(this.ctx.currentTime + (duration || 0.2) + 0.02);
        }

        place() {
            this.playTone(660, 0.08, 'square', 0.15);
            setTimeout(() => this.playTone(880, 0.1, 'sine', 0.12), 40);
        }
        clear() {
            this.playTone(1200, 0.12, 'sawtooth', 0.18);
            setTimeout(() => this.playTone(1500, 0.15, 'sine', 0.14), 80);
        }
        combo(level) {
            const base = 880 + level * 60;
            this.playTone(base, 0.12, 'square', 0.15);
            setTimeout(() => this.playTone(base * 1.26, 0.1, 'sine', 0.14), 60);
        }
        gameOver() {
            this.playTone(220, 0.4, 'sawtooth', 0.2);
            setTimeout(() => this.playTone(180, 0.5, 'sawtooth', 0.15), 120);
        }
        levelUp() {
            for (let i = 0; i < 4; i++) setTimeout(() => this.playTone(440 * (1 + i * 0.2), 0.12, 'triangle', 0.17), i * 80);
        }
        tap() { this.playTone(1000, 0.04, 'sine', 0.12); }
        err() { this.playTone(160, 0.2, 'square', 0.14); }

        startBgm() {
            if (!this._init) this.init();
            if (!this.ctx || this._bgmNodes) return;
            this.resume();
            const ctx = this.ctx;
            const base = ctx.createOscillator();
            const baseGain = ctx.createGain();
            const lfo = ctx.createOscillator();
            const lfoGain = ctx.createGain();
            base.type = 'triangle';
            base.frequency.value = 110;
            lfo.frequency.value = 0.3;
            lfoGain.gain.value = 30;
            baseGain.gain.value = 0.08;
            lfo.connect(lfoGain);
            lfoGain.connect(base.frequency);
            base.connect(baseGain);
            baseGain.connect(this.bgmGain);
            base.start();
            lfo.start();
            this._bgmNodes = { base, baseGain, lfo };
        }

        stopBgm() {
            if (!this._bgmNodes) return;
            try {
                this._bgmNodes.base.stop();
                this._bgmNodes.lfo.stop();
            } catch (e) {}
            this._bgmNodes = null;
        }

        applyConfig() { this._apply(); }
    }

    BB.AudioManager = AudioManager;
})(window);
