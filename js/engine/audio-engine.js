/* =========================================================================
 * Block Blast Mobile Ultimate — Audio Engine (WebAudio)
 * -------------------------------------------------------------------------
 * WebAudio API を使った軽量な効果音／BGM エンジン。外部音源ファイルは
 * 使わず、オシレーター合成で SE を生成する（サイズ増大を避けつつ
 * モバイルでも動作するようにするため）。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class AudioEngine {
        constructor() {
            this.ctx = null;
            this.masterGain = null;
            this.sfxGain = null;
            this.bgmGain = null;
            this.enabled = true;
            this.volumes = { master: 0.8, sfx: 0.9, bgm: 0.5 };
            this.muted = false;
            this.bgmOscillators = [];
            this.initialized = false;
        }

        init() {
            if (this.initialized) return;
            try {
                const AC = window.AudioContext || window.webkitAudioContext;
                if (!AC) return;
                this.ctx = new AC();
                this.masterGain = this.ctx.createGain();
                this.sfxGain = this.ctx.createGain();
                this.bgmGain = this.ctx.createGain();
                this.masterGain.gain.value = this.volumes.master;
                this.sfxGain.gain.value = this.volumes.sfx;
                this.bgmGain.gain.value = this.volumes.bgm;
                this.sfxGain.connect(this.masterGain);
                this.bgmGain.connect(this.masterGain);
                this.masterGain.connect(this.ctx.destination);
                this.initialized = true;
            } catch (e) {
                console.warn('AudioEngine init failed', e);
            }
        }

        resume() {
            if (this.ctx && this.ctx.state === 'suspended') {
                this.ctx.resume();
            }
        }

        setVolume(kind, value) {
            this.volumes[kind] = value;
            if (!this.initialized) return;
            if (kind === 'master') this.masterGain.gain.value = value;
            if (kind === 'sfx') this.sfxGain.gain.value = value;
            if (kind === 'bgm') this.bgmGain.gain.value = value;
        }

        setMuted(v) {
            this.muted = !!v;
            if (!this.initialized) return;
            this.masterGain.gain.value = this.muted ? 0 : this.volumes.master;
        }

        playTone(opts) {
            if (!this.initialized || !this.enabled || this.muted) return;
            opts = opts || {};
            const freq = opts.freq || 440;
            const duration = opts.duration || 0.15;
            const type = opts.type || 'sine';
            const volume = opts.volume || 0.4;
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, now);
            if (opts.sweepTo) {
                osc.frequency.exponentialRampToValueAtTime(opts.sweepTo, now + duration);
            }
            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(volume, now + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
            osc.connect(gain).connect(this.sfxGain);
            osc.start(now);
            osc.stop(now + duration);
        }

        sePlace() {
            this.playTone({ freq: 540, duration: 0.08, type: 'triangle', volume: 0.25 });
            setTimeout(() => this.playTone({ freq: 720, duration: 0.06, type: 'sine', volume: 0.15 }), 40);
        }

        seClear() {
            this.playTone({ freq: 880, sweepTo: 1760, duration: 0.3, type: 'sawtooth', volume: 0.25 });
        }

        seCombo(combo) {
            const f = Math.min(1600, 400 + combo * 90);
            this.playTone({ freq: f, duration: 0.18, type: 'square', volume: 0.22 });
        }

        seButton() {
            this.playTone({ freq: 660, duration: 0.05, type: 'triangle', volume: 0.18 });
        }

        seGameOver() {
            this.playTone({ freq: 440, sweepTo: 110, duration: 0.7, type: 'sawtooth', volume: 0.3 });
        }

        seLevelUp() {
            this.playTone({ freq: 523, duration: 0.12, type: 'triangle', volume: 0.25 });
            setTimeout(() => this.playTone({ freq: 659, duration: 0.12, type: 'triangle', volume: 0.25 }), 100);
            setTimeout(() => this.playTone({ freq: 784, duration: 0.18, type: 'triangle', volume: 0.3 }), 200);
        }

        startBgm(id) {
            if (!this.initialized || !this.enabled || this.muted) return;
            this.stopBgm();
            const now = this.ctx.currentTime;
            const scale = [262, 294, 330, 349, 392, 440, 494, 523];
            const bgm = [];
            for (let i = 0; i < 2; i++) {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = i === 0 ? 'triangle' : 'sine';
                osc.frequency.value = scale[(i * 3) % scale.length];
                gain.gain.value = 0.05;
                osc.connect(gain).connect(this.bgmGain);
                osc.start(now);
                bgm.push({ osc, gain, step: 0 });
            }
            this._bgmInterval = setInterval(() => {
                if (!this.bgmOscillators.length) return;
                for (const b of this.bgmOscillators) {
                    b.step = (b.step + 1) % scale.length;
                    b.osc.frequency.setValueAtTime(scale[b.step], this.ctx.currentTime);
                }
            }, 380);
            this.bgmOscillators = bgm;
        }

        stopBgm() {
            if (this._bgmInterval) { clearInterval(this._bgmInterval); this._bgmInterval = null; }
            for (const b of this.bgmOscillators) {
                try { b.osc.stop(); } catch (e) {}
            }
            this.bgmOscillators = [];
        }
    }

    BB.AudioEngine = AudioEngine;
})(window);
