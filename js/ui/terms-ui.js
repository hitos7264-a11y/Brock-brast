/* =========================================================================
 * Terms UI — 利用規約、プライバシーポリシー、特定商取引法表記など
 * -------------------------------------------------------------------------
 * BB.TERMS_DATA を元にタブ切り替えで表示する。初回起動時には同意ダイアログを
 * 出し、承諾しない限りアプリ全体を使用できないようにする。
 * ========================================================================= */
(function (global) {
    'use strict';
    const BB = global.BB || (global.BB = {});

    class TermsUI {
        constructor(storage, modal) {
            this.storage = storage;
            this.modal = modal;
            this.tabsEl = document.getElementById('terms-tabs');
            this.contentEl = document.getElementById('terms-content');
            this.data = BB.TERMS_DATA || {};
            this.activeTab = 'tos';
            this._bind();
            this.render();
        }

        _bind() {
            if (this.tabsEl) {
                this.tabsEl.querySelectorAll('[data-terms-tab]').forEach(el => {
                    el.addEventListener('click', () => {
                        this.activeTab = el.dataset.termsTab;
                        this.tabsEl.querySelectorAll('[data-terms-tab]').forEach(x => x.classList.toggle('active', x === el));
                        this.render();
                    });
                });
            }
        }

        render() {
            if (!this.contentEl) return;
            const body = this.data[this.activeTab] || '（この規約は準備中です）';
            this.contentEl.innerHTML = `<article class="terms-article">${body}</article>`;
        }

        hasConsented() {
            if (!this.storage) return false;
            return !!this.storage.load('termsConsented', false);
        }

        markConsented() {
            this.storage && this.storage.save('termsConsented', { at: Date.now(), version: this.data.version || '1.0.0' });
        }

        showConsentDialog(onAccept) {
            this.modal.open({
                title: '利用規約への同意',
                html: `
                  <p>Block Blast Ultimate を遊ぶには、以下の利用規約・プライバシーポリシーに同意する必要があります。</p>
                  <div class="terms-scrollbox">${this.data.tosShort || this.data.tos || ''}</div>
                  <label><input type="checkbox" id="consent-tos"> 利用規約に同意します</label><br>
                  <label><input type="checkbox" id="consent-priv"> プライバシーポリシーに同意します</label><br>
                  <label><input type="checkbox" id="consent-age"> 13歳以上です（13歳未満の場合は保護者の同意を得ています）</label>
                `,
                closeOnOverlay: false,
                buttons: [
                    {
                        label: '同意する', type: 'primary', keepOpen: true, onClick: () => {
                            const a = document.getElementById('consent-tos')?.checked;
                            const b = document.getElementById('consent-priv')?.checked;
                            const c = document.getElementById('consent-age')?.checked;
                            if (a && b && c) {
                                this.markConsented();
                                this.modal.closeTop();
                                onAccept && onAccept();
                            }
                        }
                    }
                ]
            });
        }
    }

    BB.TermsUI = TermsUI;
})(window);
