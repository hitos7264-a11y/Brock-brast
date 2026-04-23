/* =========================================================================
 * Block Blast Mobile Ultimate — Terms of Service Scene
 * -------------------------------------------------------------------------
 * 利用規約・プライバシーポリシー・特定商取引法表記を章別に表示する画面。
 * BB.TERMS_DATA に入っている詳細テキストを展開する。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class TermsScene extends BB.BaseScene {
        constructor(el, app) {
            super('terms', el);
            this.app = app;
            this.tab = 'terms';
            this._build();
        }
        _build() {
            this.el.innerHTML = `
                <header class="terms-header">
                    <button class="btn-ghost" data-back>← 戻る</button>
                    <h2>利用規約 / プライバシー</h2>
                    <div></div>
                </header>
                <nav class="terms-tabs">
                    <button class="terms-tab active" data-tab="terms">利用規約</button>
                    <button class="terms-tab" data-tab="privacy">プライバシー</button>
                    <button class="terms-tab" data-tab="commerce">特定商取引法</button>
                    <button class="terms-tab" data-tab="minors">未成年の方へ</button>
                    <button class="terms-tab" data-tab="safety">安心安全</button>
                </nav>
                <article class="terms-body" data-terms-body></article>
                <footer class="terms-footer">
                    <button class="btn btn-primary" data-action="agree">同意して続行</button>
                </footer>
            `;
            this.body = this.el.querySelector('[data-terms-body]');
            this.el.querySelector('[data-back]').addEventListener('click', () => this._sm.back());
            this.el.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => this._setTab(b.getAttribute('data-tab'))));
            this.el.querySelector('[data-action="agree"]').addEventListener('click', () => {
                if (this.app.inventory) this.app.inventory.setAgreedTerms(true);
                this.app.ui.toast('ご同意ありがとうございます', { type: 'success' });
                this._sm.go('title');
            });
        }
        enter() { this._setTab(this.tab); }
        _setTab(t) {
            this.tab = t;
            this.el.querySelectorAll('.terms-tab').forEach(b => b.classList.toggle('active', b.getAttribute('data-tab') === t));
            this._render();
        }
        _render() {
            const data = BB.TERMS_DATA || {};
            const doc = data[this.tab] || { title: '—', sections: [] };
            this.body.innerHTML = `
                <h3 class="terms-title">${doc.title || ''}</h3>
                <p class="terms-lead">${doc.lead || ''}</p>
                ${(doc.sections || []).map((s, i) => `
                    <section class="terms-section">
                        <h4>第${i + 1}条 ${s.heading}</h4>
                        ${(s.paragraphs || []).map(p => `<p>${p}</p>`).join('')}
                        ${s.list ? `<ul>${s.list.map(li => `<li>${li}</li>`).join('')}</ul>` : ''}
                    </section>
                `).join('')}
                ${doc.footer ? `<p class="terms-foot">${doc.footer}</p>` : ''}
            `;
        }
    }
    BB.TermsScene = TermsScene;
})(window);
