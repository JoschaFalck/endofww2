// js/engine/InfoBoardSystem.js
// Infotafel-Interaktion: Nähe erkennen, Highlighting, Klick/E-Taste

import * as THREE from 'three';

const COLOR_DEFAULT  = 0xeeeecc;
const COLOR_ACTIVE   = 0xffdd66;
const INTERACT_RANGE = 4.5;

export class InfoBoardSystem {
  constructor(camera) {
    this.camera = camera;
    this.raycaster = new THREE.Raycaster();
    this.boards = [];
    this.nearestBoard = null;

    this._onKeyDown = this._onKeyDown.bind(this);
    this._onClick   = this._onClick.bind(this);
    this.onOpen = null;  // Callback: (boardId) => void
  }

  enable() {
    document.addEventListener('keydown', this._onKeyDown);
    document.addEventListener('click',   this._onClick);
  }

  disable() {
    document.removeEventListener('keydown', this._onKeyDown);
    document.removeEventListener('click',   this._onClick);
    // Farben zurücksetzen
    for (const b of this.boards) b.material.color.setHex(COLOR_DEFAULT);
    this.nearestBoard = null;
  }

  setBoards(boardMeshes) {
    this.boards = boardMeshes;
  }

  // Jeden Frame aufrufen
  update(playerPos) {
    this.nearestBoard = null;
    let minDist = Infinity;

    for (const board of this.boards) {
      const dist = playerPos.distanceTo(board.position);
      board.material.color.setHex(dist < INTERACT_RANGE ? COLOR_ACTIVE : COLOR_DEFAULT);
      if (dist < INTERACT_RANGE && dist < minDist) {
        minDist = dist;
        this.nearestBoard = board;
      }
    }
    return this.nearestBoard !== null;
  }

  _tryInteract() {
    if (!this.nearestBoard || !this.onOpen) return;
    this.onOpen(this.nearestBoard.userData.boardId);
  }

  _onKeyDown(e) {
    if (e.code === 'KeyE' || e.code === 'KeyF') this._tryInteract();
  }

  _onClick() {
    // Nur auslösen wenn Pointer gelockt (im Spiel)
    if (document.pointerLockElement) this._tryInteract();
  }
}
