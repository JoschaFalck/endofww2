// js/engine/PlayerController.js
// Ego-Perspektiv-Steuerung: PointerLockControls + WASD

import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

export class PlayerController {
  constructor(camera, domElement) {
    this.controls = new PointerLockControls(camera, domElement);
    this.velocity = new THREE.Vector3();
    this.keys = { w: false, a: false, s: false, d: false };
    this.speed = 6.0;
    this.damping = 12.0;
    this.enabled = false;

    this._onKeyDown = this._onKeyDown.bind(this);
    this._onKeyUp = this._onKeyUp.bind(this);
    document.addEventListener('keydown', this._onKeyDown);
    document.addEventListener('keyup', this._onKeyUp);
  }

  _onKeyDown(e) {
    switch (e.code) {
      case 'KeyW': case 'ArrowUp':    this.keys.w = true; break;
      case 'KeyS': case 'ArrowDown':  this.keys.s = true; break;
      case 'KeyA': case 'ArrowLeft':  this.keys.a = true; break;
      case 'KeyD': case 'ArrowRight': this.keys.d = true; break;
    }
  }

  _onKeyUp(e) {
    switch (e.code) {
      case 'KeyW': case 'ArrowUp':    this.keys.w = false; break;
      case 'KeyS': case 'ArrowDown':  this.keys.s = false; break;
      case 'KeyA': case 'ArrowLeft':  this.keys.a = false; break;
      case 'KeyD': case 'ArrowRight': this.keys.d = false; break;
    }
  }

  update(delta) {
    if (!this.controls.isLocked || !this.enabled) return;

    // Reibung
    this.velocity.x -= this.velocity.x * this.damping * delta;
    this.velocity.z -= this.velocity.z * this.damping * delta;

    const forward = Number(this.keys.w) - Number(this.keys.s);
    const right   = Number(this.keys.d) - Number(this.keys.a);

    if (forward !== 0) this.velocity.z -= forward * this.speed * 50 * delta;
    if (right   !== 0) this.velocity.x -= right   * this.speed * 50 * delta;

    this.controls.moveRight(-this.velocity.x * delta);
    this.controls.moveForward(-this.velocity.z * delta);
  }

  lock()   { this.controls.lock(); }
  unlock() { this.controls.unlock(); }

  get isLocked() { return this.controls.isLocked; }
  get position() { return this.controls.getObject().position; }
  get object()   { return this.controls.getObject(); }

  setPosition(x, y, z) {
    this.controls.getObject().position.set(x, y, z);
    this.velocity.set(0, 0, 0);
  }

  destroy() {
    document.removeEventListener('keydown', this._onKeyDown);
    document.removeEventListener('keyup', this._onKeyUp);
    this.controls.dispose();
  }
}
