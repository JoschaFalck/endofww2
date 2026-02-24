// js/ui/InfoOverlay.js
// Vollbild-Infotafel-Modal: zeigt Titel, Text und optionales Bild

export class InfoOverlay {
  constructor() {
    this.el       = document.getElementById('info-overlay');
    this.content  = document.getElementById('info-content');
    this.closeBtn = document.getElementById('info-close');
    this.onClose  = null;

    this.closeBtn.addEventListener('click', () => this._close());
    document.addEventListener('keydown', (e) => {
      if (e.code === 'Escape' && !this.el.classList.contains('hidden')) {
        this._close();
      }
    });
  }

  show(boardData) {
    if (!boardData) return;

    let html = `<h2 class="info-title">${boardData.title}</h2>`;

    if (boardData.image) {
      html += `
        <div class="info-body with-image">
          <div class="info-img-wrap">
            <img src="${boardData.image}"
                 alt="${boardData.imageAlt || ''}"
                 class="info-img"
                 loading="eager">
            ${boardData.imageAlt
              ? `<span class="info-img-caption">${boardData.imageAlt}</span>`
              : ''}
          </div>
          <div class="info-text-wrap">
            <p class="info-text">${boardData.text}</p>
          </div>
        </div>`;
    } else {
      html += `<div class="info-body"><p class="info-text">${boardData.text}</p></div>`;
    }

    this.content.innerHTML = html;
    this.el.classList.remove('hidden');
  }

  _close() {
    this.el.classList.add('hidden');
    this.content.innerHTML = '';
    if (this.onClose) this.onClose();
  }

  hide() { this._close(); }
}
