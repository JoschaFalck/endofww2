// js/state/ProgressStore.js
// Fortschritt in localStorage speichern und lesen

const STORAGE_KEY = 'ww2_lernspiel_progress_v1';

const DEFAULT_STATE = {
  chaptersCompleted: [],   // z.B. [1, 2]
  chapterScores: {},       // z.B. { 1: 4, 2: 5 }
  boardsRead: {},          // z.B. { 'ch1_board1': true }
  finalTestScore: null,
  lastChapterPlayed: 0,
};

export const ProgressStore = {
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  },

  save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('localStorage nicht verfügbar:', e);
    }
  },

  markChapterComplete(chapterNum, score) {
    const state = this.load();
    if (!state.chaptersCompleted.includes(chapterNum)) {
      state.chaptersCompleted.push(chapterNum);
    }
    state.chapterScores[chapterNum] = score;
    state.lastChapterPlayed = chapterNum;
    this.save(state);
  },

  markBoardRead(boardId) {
    const state = this.load();
    if (!state.boardsRead) state.boardsRead = {};
    state.boardsRead[boardId] = true;
    this.save(state);
  },

  saveFinalTest(score) {
    const state = this.load();
    state.finalTestScore = score;
    this.save(state);
  },

  reset() {
    localStorage.removeItem(STORAGE_KEY);
  },

  isChapterComplete(num) {
    return this.load().chaptersCompleted.includes(num);
  },

  allChaptersComplete() {
    const state = this.load();
    return [1, 2, 3, 4].every(n => state.chaptersCompleted.includes(n));
  }
};
