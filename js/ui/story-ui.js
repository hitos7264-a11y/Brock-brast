/* =========================================================================
 * Story UI — ストーリーモード: 章選択、セリフ、進行管理
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class StoryUI {
        constructor(screenMgr, storage) {
            this.screenMgr = screenMgr;
            this.storage = storage;
            this.chapters = BB.STORY_CHAPTERS || [];
            this.progress = storage ? storage.load('story-progress', { chapter: 1, scene: 1, completed: {} }) : { chapter: 1, scene: 1, completed: {} };
            this.listEl = document.getElementById('story-chapter-list');
            this.dialogEl = document.getElementById('story-dialog');
            this.currentChapter = null;
            this.currentSceneIndex = 0;
            this._render();
        }

        save() {
            this.storage && this.storage.save('story-progress', this.progress);
        }

        _render() {
            if (!this.listEl) return;
            this.listEl.innerHTML = '';
            this.chapters.forEach((ch, i) => {
                const unlocked = i === 0 || this.progress.completed[this.chapters[i - 1].id];
                const el = document.createElement('div');
                el.className = 'story-chapter-card' + (unlocked ? '' : ' locked');
                el.innerHTML = `
                  <div class="story-chapter-number">第${i + 1}章</div>
                  <div class="story-chapter-title">${ch.title}</div>
                  <div class="story-chapter-summary">${ch.summary || ''}</div>
                  <div class="story-chapter-meta">${ch.scenes.length} シーン</div>
                `;
                if (unlocked) {
                    el.addEventListener('click', () => this.startChapter(ch));
                }
                this.listEl.appendChild(el);
            });
        }

        startChapter(chapter) {
            this.currentChapter = chapter;
            this.currentSceneIndex = 0;
            this._showScene();
        }

        _showScene() {
            const scene = this.currentChapter.scenes[this.currentSceneIndex];
            if (!scene) { this._finishChapter(); return; }
            if (this.dialogEl) {
                this.dialogEl.innerHTML = `
                  <div class="story-scene">
                    <div class="story-scene-bg" style="background:${scene.background || '#111'}"></div>
                    <div class="story-scene-character">
                      <img src="${scene.characterImage || ''}" alt="" onerror="this.style.display='none'">
                      <div class="story-character-name">${scene.speaker || ''}</div>
                    </div>
                    <div class="story-scene-text">${scene.text || ''}</div>
                    <div class="story-scene-actions">
                      ${(scene.choices || [{ label: '次へ' }]).map((c, i) => `<button class="story-choice" data-idx="${i}">${c.label}</button>`).join('')}
                    </div>
                  </div>`;
                this.dialogEl.querySelectorAll('.story-choice').forEach(b => {
                    b.addEventListener('click', (e) => {
                        const idx = parseInt(b.dataset.idx, 10);
                        const choice = (scene.choices || [{}])[idx] || {};
                        if (choice.next) this.currentSceneIndex = this._findSceneIndex(choice.next);
                        else this.currentSceneIndex++;
                        if (scene.battle || choice.battle) {
                            BB.App && BB.App.startGame('story', { chapter: this._chapterNum(), scene: this.currentSceneIndex });
                        } else {
                            this._showScene();
                        }
                    });
                });
            }
        }

        _findSceneIndex(id) {
            return this.currentChapter.scenes.findIndex(s => s.id === id);
        }

        _chapterNum() {
            return this.chapters.indexOf(this.currentChapter) + 1;
        }

        _finishChapter() {
            this.progress.completed[this.currentChapter.id] = true;
            this.progress.chapter = Math.max(this.progress.chapter, this._chapterNum() + 1);
            this.save();
            this._render();
            this.screenMgr && this.screenMgr.show('story-screen');
        }
    }

    BB.StoryUI = StoryUI;
})(window);
