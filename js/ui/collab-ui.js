/* Collab UI — 外部コラボ一覧と報酬受け取り */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class CollabUI {
        constructor(collabSystem, toast) {
            this.collab = collabSystem;
            this.toast = toast;
            this.listEl = document.getElementById('collab-list');
            this.render();
        }

        render() {
            if (!this.listEl || !this.collab) return;
            this.listEl.innerHTML = '';
            const active = this.collab.active();
            if (active.length === 0) {
                this.listEl.innerHTML = '<p class="collab-empty">現在、開催中のコラボはありません。</p>';
                return;
            }
            for (const c of active) {
                const el = document.createElement('div');
                el.className = 'collab-card';
                el.innerHTML = `
                  <div class="collab-banner" style="background:${c.color || '#333'}">${c.bannerLabel || c.title}</div>
                  <div class="collab-title">${c.title}</div>
                  <div class="collab-desc">${c.description || ''}</div>
                  <div class="collab-period">開催: ${this._fmt(c.start)} - ${this._fmt(c.end)}</div>
                  <div class="collab-notice">本コラボは所定のライセンス契約に基づいて実施されます。</div>
                  <ul class="collab-rewards">
                    ${(c.rewards || []).map(r => `<li data-rid="${r.id}">${r.label} <button class="collab-claim" data-cid="${c.id}" data-rid="${r.id}">受取</button></li>`).join('')}
                  </ul>
                `;
                this.listEl.appendChild(el);
            }
            this.listEl.querySelectorAll('.collab-claim').forEach(b => {
                b.addEventListener('click', () => {
                    const ok = this.collab.claimReward(b.dataset.cid, b.dataset.rid);
                    this.toast && (ok ? this.toast.success('報酬を受け取りました') : this.toast.warn('既に受取済み、または受取不可'));
                });
            });
        }

        _fmt(t) {
            if (!t) return '未定';
            const d = new Date(t);
            return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
        }
    }

    BB.CollabUI = CollabUI;
})(window);
