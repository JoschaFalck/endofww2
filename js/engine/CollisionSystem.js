// js/engine/CollisionSystem.js
// Einfache Raycaster-Kollision in 4 horizontalen Richtungen

import * as THREE from 'three';

export class CollisionSystem {
  constructor() {
    this.raycaster = new THREE.Raycaster();
    this.margin = 0.55;
    this._dirs = [
      new THREE.Vector3( 1, 0,  0),
      new THREE.Vector3(-1, 0,  0),
      new THREE.Vector3( 0, 0,  1),
      new THREE.Vector3( 0, 0, -1),
    ];
  }

  resolve(playerPos, wallObjects) {
    if (!wallObjects || wallObjects.length === 0) return;

    for (const dir of this._dirs) {
      this.raycaster.set(playerPos, dir);
      const hits = this.raycaster.intersectObjects(wallObjects, false);
      if (hits.length > 0 && hits[0].distance < this.margin) {
        const push = this.margin - hits[0].distance;
        playerPos.addScaledVector(dir, -push);
      }
    }
  }
}
