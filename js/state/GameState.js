// js/state/GameState.js
// Zentraler Zustandsautomat — alle Module abonnieren diesen

export class GameState {
  constructor() {
    this.current = 'MAIN_MENU';
    this.currentChapter = 0;
    this._listeners = {};
  }

  transition(newState, payload = {}) {
    const prev = this.current;
    this.current = newState;
    this._emit('stateChange', { from: prev, to: newState, ...payload });
  }

  on(event, fn) {
    if (!this._listeners[event]) this._listeners[event] = [];
    this._listeners[event].push(fn);
  }

  off(event, fn) {
    if (!this._listeners[event]) return;
    this._listeners[event] = this._listeners[event].filter(f => f !== fn);
  }

  _emit(event, data) {
    if (!this._listeners[event]) return;
    for (const fn of this._listeners[event]) fn(data);
  }
}

export const gameState = new GameState();
