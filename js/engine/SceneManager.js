// js/engine/SceneManager.js
// Lädt und entlädt Kapitelszenen, verwaltet den Render-Loop

import * as THREE from 'three';
import { Chapter1Scene } from '../scenes/Chapter1Scene.js';
import { Chapter2Scene } from '../scenes/Chapter2Scene.js';
import { Chapter3Scene } from '../scenes/Chapter3Scene.js';
import { Chapter4Scene } from '../scenes/Chapter4Scene.js';

const CHAPTER_MAP = {
  1: Chapter1Scene,
  2: Chapter2Scene,
  3: Chapter3Scene,
  4: Chapter4Scene,
};

export class SceneManager {
  constructor(renderer, camera) {
    this.renderer = renderer;
    this.camera   = camera;
    this.activeScene = null;
    this._animId = null;
    this._clock  = new THREE.Clock();
    this.onFrame = null;  // Callback für Player-Update etc.
  }

  loadChapter(num) {
    this.unloadCurrent();
    const SceneClass = CHAPTER_MAP[num];
    if (!SceneClass) return;
    this.activeScene = new SceneClass(this.camera);
    this.activeScene.build();
    this._clock.getDelta(); // reset
  }

  unloadCurrent() {
    this.stopLoop();
    if (this.activeScene) {
      this.activeScene.dispose();
      this.activeScene = null;
    }
  }

  startLoop() {
    if (this._animId !== null) return;
    const tick = () => {
      this._animId = requestAnimationFrame(tick);
      const delta = this._clock.getDelta();
      if (this.activeScene) this.activeScene.update(delta);
      if (this.onFrame) this.onFrame(delta);
      if (this.activeScene) {
        this.renderer.render(this.activeScene.threeScene, this.camera);
      }
    };
    tick();
  }

  stopLoop() {
    if (this._animId !== null) {
      cancelAnimationFrame(this._animId);
      this._animId = null;
    }
  }

  get scene() { return this.activeScene; }

  renderOnce() {
    if (this.activeScene) {
      this.renderer.render(this.activeScene.threeScene, this.camera);
    }
  }
}
