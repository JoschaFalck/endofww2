// js/ui/HUD.js
// In-Game HUD: Kapiteltitel, Fortschrittsbalken, Fadenkreuz, Interaktions-Hinweis

export class HUD {
  constructor() {
    this.hud          = document.getElementById('hud');
    this.titleEl      = document.getElementById('chapter-title');
    this.progressBar  = document.getElementById('progress-bar');
    this.interactHint = document.getElementById('interact-hint');
    this.crosshair    = document.getElementById('crosshair');
  }

  show() { this.hud.classList.remove('hidden'); }
  hide() { this.hud.classList.add('hidden'); }

  setChapter(num, title) {
    this.titleEl.textContent = `Kapitel ${num}: ${title}`;
    this.setProgress(num - 1, 4);
  }

  setProgress(done, total) {
    const pct = Math.round((done / total) * 100);
    this.progressBar.style.width = `${pct}%`;
    this.progressBar.setAttribute('aria-valuenow', pct);
  }

  showInteractHint(show) {
    if (show) {
      this.interactHint.classList.remove('hidden');
    } else {
      this.interactHint.classList.add('hidden');
    }
  }

  showCrosshair(show) {
    this.crosshair.style.display = show ? 'block' : 'none';
  }
}
