/* =========================================================================
 * Block Blast Mobile Ultimate — Story Scene
 * -------------------------------------------------------------------------
 * ストーリーモードの章選択／場面表示／ダイアログ進行画面。
 * BB.STORY_CHAPTERS に定義された章情報を元に、
 * チャプター一覧 → シーン表示 → ゲーム開始 の流れを提供する。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class StoryScene extends BB.BaseScene {
        constructor(el, app) {
            super('story', el);
            this.app = app;
            this.mode = 'chapters';
            this.current = null;
            this._build();
        }

        _build() {
            this.el.innerHTML = `
                <header class="story-header">
                    <button class="btn-ghost" data-back>← メニュー</button>
                    <h2>ストーリーモード</h2>
                    <div></div>
                </header>
                <div class="story-body" data-story-body></div>
            `;
            this.body = this.el.querySelector('[data-story-body]');
            this.el.querySelector('[data-back]').addEventListener('click', () => this._sm.go('menu'));
        }

        enter() {
            this._renderChapters();
        }

        _renderChapters() {
            const chapters = BB.STORY_CHAPTERS || [];
            const progress = this.app.storyProgress || { chapter: 1, scene: 1 };
            this.body.innerHTML = `
                <div class="story-intro-card">
                    <h3>ブロックの星を取り戻せ</h3>
                    <p>色と形を失った世界に、光を取り戻す 12 章の旅路。
                        主人公キューブィと共にラインを繋ぎ、星の欠片を集めよう。</p>
                </div>
                <div class="story-chapters">
                ${chapters.map((ch, i) => {
                    const locked = (i + 1) > progress.chapter;
                    return `
                        <button class="chapter-card ${locked ? 'locked' : ''}" data-chapter="${ch.id}" ${locked ? 'disabled' : ''}>
                            <div class="chapter-num">Chapter ${ch.id}</div>
                            <div class="chapter-title">${ch.title}</div>
                            <div class="chapter-desc">${ch.subtitle || ''}</div>
                            <div class="chapter-meta">
                                <span>推奨Lv: ${ch.recommendLevel || 1}</span>
                                <span>${ch.scenes ? ch.scenes.length : 0} シーン</span>
                            </div>
                            ${locked ? '<div class="chapter-lock">🔒 未開放</div>' : ''}
                        </button>
                    `;
                }).join('')}
                </div>
            `;
            this.body.querySelectorAll('[data-chapter]').forEach(btn => {
                btn.addEventListener('click', () => this._openChapter(parseInt(btn.getAttribute('data-chapter'))));
            });
        }

        _openChapter(chapterId) {
            const chapters = BB.STORY_CHAPTERS || [];
            const ch = chapters.find(c => c.id === chapterId);
            if (!ch) return;
            this.current = ch;
            this._renderScenes(ch);
        }

        _renderScenes(ch) {
            const scenes = ch.scenes || [];
            this.body.innerHTML = `
                <div class="chapter-banner">
                    <button class="btn-ghost" data-back-chapters>← 章選択</button>
                    <h3>Chapter ${ch.id}: ${ch.title}</h3>
                </div>
                <div class="story-scenes">
                ${scenes.map((sc, i) => `
                    <div class="scene-card">
                        <div class="scene-num">Scene ${i + 1}</div>
                        <div class="scene-title">${sc.title || ''}</div>
                        <div class="scene-dialog">
                            ${(sc.dialog || []).map(d => `
                                <div class="dialog-line">
                                    <span class="speaker">${d.speaker || ''}</span>
                                    <span class="line">${d.text || ''}</span>
                                </div>
                            `).join('')}
                        </div>
                        <button class="scene-play" data-scene="${i + 1}">▶ プレイ</button>
                    </div>
                `).join('')}
                </div>
            `;
            this.body.querySelector('[data-back-chapters]').addEventListener('click', () => this._renderChapters());
            this.body.querySelectorAll('[data-scene]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const scene = parseInt(btn.getAttribute('data-scene'));
                    this._sm.go('game', {
                        mode: 'story',
                        chapter: ch.id,
                        scene,
                        difficulty: ch.difficulty || 'normal',
                    });
                });
            });
        }
    }

    BB.StoryScene = StoryScene;
})(window);
