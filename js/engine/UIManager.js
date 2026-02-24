// js/engine/UIManager.js
// Koordiniert alle DOM-Overlays basierend auf dem Spielzustand

import { InfoOverlay }  from '../ui/InfoOverlay.js';
import { HUD }          from '../ui/HUD.js';
import { QuizUI }       from '../ui/QuizUI.js';
import { FinalTestUI }  from '../ui/FinalTestUI.js';
import { ProgressStore } from '../state/ProgressStore.js';
import { chapter1Content } from '../content/chapter1.js';
import { chapter2Content } from '../content/chapter2.js';
import { chapter3Content } from '../content/chapter3.js';
import { chapter4Content } from '../content/chapter4.js';
import { finalTestData }   from '../content/finalTest.js';

const CHAPTER_CONTENT = {
  1: chapter1Content,
  2: chapter2Content,
  3: chapter3Content,
  4: chapter4Content,
};

const CHAPTER_NAMES = {
  1: 'Stalingrad & die Wende',
  2: 'D-Day & die Westfront',
  3: 'Das Ende des Krieges',
  4: 'Kapitulation & Nachkrieg',
};

// Startpositionen in der Szene für jedes Kapitel [x, y, z]
const SPAWN_POSITIONS = {
  1: [0,  1.7,  1],
  2: [0,  1.7,  2],
  3: [0,  1.7,  2],
  4: [0,  1.7,  7],
};

export class UIManager {
  constructor(gameState, sceneManager, player, infoBoardSystem) {
    this.gameState       = gameState;
    this.sceneManager    = sceneManager;
    this.player          = player;
    this.infoBoardSystem = infoBoardSystem;

    this.infoOverlay  = new InfoOverlay();
    this.hud          = new HUD();
    this.quizUI       = new QuizUI();
    this.finalTestUI  = new FinalTestUI();

    this._menuEl     = document.getElementById('main-menu');
    this._lockScreen = document.getElementById('lock-screen');
    this._lockBtn    = document.getElementById('btn-lock');

    this._setupMenuButtons();
    this._setupPointerLock();
    this._setupInfoBoardSystem();
    this._listenState();
  }

  // ── Hauptmenü aufbauen und anzeigen ──────────────────────

  showMainMenu() {
    this._menuEl.classList.remove('hidden');
    this.hud.hide();
    this.quizUI.hide();
    this.finalTestUI.hide();
    this.infoOverlay.hide();
    this._lockScreen.classList.add('hidden');
    this._buildChapterList();
  }

  _buildChapterList() {
    const list = document.getElementById('chapter-list');
    list.innerHTML = '';
    const progress = ProgressStore.load();

    for (let num = 1; num <= 4; num++) {
      const done    = progress.chaptersCompleted.includes(num);
      const locked  = num > 1 && !progress.chaptersCompleted.includes(num - 1);
      const score   = progress.chapterScores[num];

      const row = document.createElement('div');
      row.className = 'chapter-row';

      const label = document.createElement('span');
      label.className = 'chapter-label';
      label.innerHTML = `${done ? '<span class="check">✓</span>' : ''}
        Kapitel ${num}: ${CHAPTER_NAMES[num]}
        ${score !== undefined ? `<span class="chapter-score">(${score}/5)</span>` : ''}`;
      row.appendChild(label);

      const btn = document.createElement('button');
      btn.className = `btn ${locked ? 'btn-locked' : 'btn-secondary'}`;
      btn.textContent = locked ? 'Gesperrt' : (done ? 'Nochmals spielen' : 'Kapitel starten');
      btn.disabled = locked;
      if (!locked) {
        btn.addEventListener('click', () => this._startChapter(num));
      }
      row.appendChild(btn);
      list.appendChild(row);
    }

    // Abschlussprüfung
    const finalBtn = document.getElementById('btn-final-test');
    const allDone  = ProgressStore.allChaptersComplete();
    finalBtn.disabled = !allDone;
    finalBtn.title = allDone ? '' : 'Schließe zuerst alle vier Kapitel ab.';
  }

  // ── Kapitel starten ───────────────────────────────────────

  _startChapter(num) {
    this._menuEl.classList.add('hidden');
    this.gameState.currentChapter = num;

    this.sceneManager.loadChapter(num);

    const spawn = SPAWN_POSITIONS[num] || [0, 1.7, 0];
    this.player.setPosition(spawn[0], spawn[1], spawn[2]);

    // Infotafeln des neuen Kapitels registrieren
    if (this.sceneManager.scene) {
      this.infoBoardSystem.setBoards(this.sceneManager.scene.infoBoards);
    }

    this.hud.show();
    this.hud.setChapter(num, CHAPTER_NAMES[num]);
    this.hud.setProgress(ProgressStore.load().chaptersCompleted.length, 4);

    // Pointer-Lock-Aufforderung anzeigen
    this._showLockScreen();
  }

  // ── Pointer-Lock-Screen ───────────────────────────────────

  _showLockScreen() {
    this._lockScreen.classList.remove('hidden');
    this.gameState.transition('PAUSED');
  }

  _setupPointerLock() {
    this._lockBtn.addEventListener('click', () => {
      this._lockScreen.classList.add('hidden');
      this.player.lock();
    });

    this.player.controls.addEventListener('lock', () => {
      this.player.enabled = true;
      this.infoBoardSystem.enable();
      this.sceneManager.startLoop();
      this.gameState.transition('PLAYING');
    });

    this.player.controls.addEventListener('unlock', () => {
      this.player.enabled = false;
      this.infoBoardSystem.disable();
      if (this.gameState.current === 'PLAYING') {
        this._showLockScreen();
      }
    });
  }

  // ── Infotafeln ────────────────────────────────────────────

  _setupInfoBoardSystem() {
    this.infoBoardSystem.onOpen = (boardId) => {
      const chNum = this.gameState.currentChapter;
      const content = CHAPTER_CONTENT[chNum];
      if (!content) return;

      const boardData = content.boards[boardId];
      if (!boardData) return;

      this.player.unlock();
      this.infoBoardSystem.disable();
      this.sceneManager.stopLoop();

      ProgressStore.markBoardRead(boardId);

      this.infoOverlay.show(boardData);
      this.infoOverlay.onClose = () => {
        // Prüfen ob alle Boards gelesen wurden → Kapitel-Quiz auslösen
        const progress = ProgressStore.load();
        const chContent = CHAPTER_CONTENT[chNum];
        const allBoardIds = Object.keys(chContent.boards);
        const allRead = allBoardIds.every(id => progress.boardsRead && progress.boardsRead[id]);

        if (allRead && !progress.chaptersCompleted.includes(chNum)) {
          this._showChapterQuiz(chNum);
        } else {
          this._resumePlay();
        }
      };
    };
  }

  setCollisionSystem(collision) {
    this._collision = collision;
  }

  _resumePlay() {
    this.sceneManager.startLoop();
    this.infoBoardSystem.enable();
    this.player.lock();
  }

  // ── Kapitel-Quiz ──────────────────────────────────────────

  _showChapterQuiz(chNum) {
    this.sceneManager.stopLoop();
    const content = CHAPTER_CONTENT[chNum];
    // chapterNum für den "Zur Abschlussprüfung"-Button-Text
    content.quiz.chapterNum = chNum;

    this.quizUI.show(content.quiz, ({ score, passed }) => {
      ProgressStore.markChapterComplete(chNum, score);
      this.quizUI.hide();
      this.hud.setProgress(ProgressStore.load().chaptersCompleted.length, 4);

      if (chNum < 4) {
        // Nächstes Kapitel
        this._startChapter(chNum + 1);
      } else {
        // Alle Kapitel abgeschlossen → Abschlussprüfung anbieten
        this._offerFinalTest();
      }
    });
  }

  // ── Abschlussprüfung ──────────────────────────────────────

  _offerFinalTest() {
    this.hud.hide();
    this._menuEl.classList.remove('hidden');
    this._buildChapterList();

    // Kleiner Hinweis
    const hint = document.getElementById('final-test-hint');
    if (hint) hint.style.display = 'block';
  }

  _startFinalTest() {
    this._menuEl.classList.add('hidden');
    this.hud.hide();
    this.finalTestUI.show(finalTestData, ({ score, returnToMenu }) => {
      if (returnToMenu) {
        this.showMainMenu();
      }
    });
  }

  // ── Menü-Buttons ──────────────────────────────────────────

  _setupMenuButtons() {
    document.getElementById('btn-start-new').addEventListener('click', () => {
      const progress = ProgressStore.load();
      const nextChapter = this._nextChapterToPlay(progress);
      this._startChapter(nextChapter);
    });

    document.getElementById('btn-final-test').addEventListener('click', () => {
      this._startFinalTest();
    });

    document.getElementById('btn-reset').addEventListener('click', () => {
      if (confirm('Möchtest du deinen gesamten Fortschritt zurücksetzen?')) {
        ProgressStore.reset();
        this._buildChapterList();
      }
    });
  }

  _nextChapterToPlay(progress) {
    for (let n = 1; n <= 4; n++) {
      if (!progress.chaptersCompleted.includes(n)) return n;
    }
    return 1; // Alle abgeschlossen → von vorne
  }

  // ── Zustandsänderungen ────────────────────────────────────

  _listenState() {
    this.gameState.on('stateChange', ({ from, to }) => {
      // Kann für weitere Zustandsreaktionen genutzt werden
    });
  }
}
