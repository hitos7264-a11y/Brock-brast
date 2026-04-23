/* =========================================================================
 * Block Blast Mobile Ultimate — Scene Manager
 * -------------------------------------------------------------------------
 * シーン（タイトル／メニュー／設定／ゲーム／ストーリー／ショップ／実績／
 * 利用規約／コラボ／ローディング）の遷移を管理する軽量ステートマシン。
 * DOM 上では data-scene 属性で各シーンコンテナを切り替える。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class SceneManager {
        constructor(root) {
            this.root = root || document.body;
            this.scenes = new Map();
            this.current = null;
            this.previous = null;
            this.history = [];
            this.transitionDuration = 350;
            this.listeners = [];
        }

        register(name, scene) {
            this.scenes.set(name, scene);
            scene._sm = this;
        }

        on(event, fn) { this.listeners.push({ event, fn }); }
        _emit(event, payload) {
            for (const l of this.listeners) if (l.event === event) { try { l.fn(payload); } catch (e) {} }
        }

        go(name, params) {
            const next = this.scenes.get(name);
            if (!next) {
                console.warn('[SceneManager] シーン未登録:', name);
                return;
            }
            const prev = this.current;
            this.previous = prev;
            this.history.push({ name: prev ? prev.name : null, ts: performance.now() });
            if (this.history.length > 30) this.history.shift();
            this._emit('transition-start', { from: prev && prev.name, to: name });
            if (prev && typeof prev.exit === 'function') {
                try { prev.exit(); } catch (e) { console.error(e); }
                prev.el && prev.el.classList.remove('scene-active');
                prev.el && prev.el.classList.add('scene-leaving');
                setTimeout(() => {
                    prev.el && prev.el.classList.remove('scene-leaving');
                    prev.el && (prev.el.style.display = 'none');
                }, this.transitionDuration);
            }
            this.current = next;
            next.el && (next.el.style.display = '');
            next.el && next.el.classList.remove('scene-leaving');
            next.el && next.el.classList.add('scene-active');
            if (typeof next.enter === 'function') {
                try { next.enter(params || {}); } catch (e) { console.error(e); }
            }
            this._emit('transition-end', { to: name });
        }

        back() {
            const h = this.history.pop();
            if (h && h.name) this.go(h.name);
        }

        currentName() { return this.current ? this.current.name : null; }
    }

    // シーン基底
    class BaseScene {
        constructor(name, el) {
            this.name = name;
            this.el = el;
        }
        enter(params) {}
        exit() {}
    }

    BB.SceneManager = SceneManager;
    BB.BaseScene = BaseScene;
})(window);
