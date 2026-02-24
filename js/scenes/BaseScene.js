// js/scenes/BaseScene.js
// Abstrakte Basisklasse für alle Kapitelszenen

import * as THREE from 'three';

export class BaseScene {
  constructor(camera) {
    this.camera = camera;
    this.threeScene = new THREE.Scene();
    this.wallObjects = [];   // für Kollisionserkennung
    this.infoBoards = [];    // für Raycast-Interaktion
    this.floorObjects = [];
    this._animatables = [];  // Objekte mit update()-Methode
  }

  build() { /* von Unterklassen überschreiben */ }
  update(delta) {
    for (const a of this._animatables) a(delta);
  }

  // ── Hilfsmethoden ──────────────────────────────────────────────

  _addInfoBoard(x, z, contentId, facingAngle = 0) {
    const mat = new THREE.MeshLambertMaterial({ color: 0x5a3e2b });
    const boardMat = new THREE.MeshLambertMaterial({ color: 0xeeeecc });

    const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.5, 0.1), mat);
    post.position.set(x, 0.75, z);

    const board = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.0, 0.08), boardMat);
    board.position.set(x, 1.85, z);
    board.rotation.y = facingAngle;
    board.userData.boardId = contentId;
    board.userData.isInfoBoard = true;
    board.userData.originalColor = 0xeeeecc;

    this.threeScene.add(post, board);
    this.infoBoards.push(board);
    return board;
  }

  _addBox(x, y, z, w, h, d, color, addToWalls = true) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshLambertMaterial({ color, flatShading: true })
    );
    mesh.position.set(x, y, z);
    this.threeScene.add(mesh);
    if (addToWalls) this.wallObjects.push(mesh);
    return mesh;
  }

  _addFloor(w, d, color, y = 0) {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshLambertMaterial({ color })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = y;
    this.threeScene.add(mesh);
    this.floorObjects.push(mesh);
    return mesh;
  }

  _addLight(type, color, intensity, x, y, z, distance = 0) {
    let light;
    if (type === 'ambient') {
      light = new THREE.AmbientLight(color, intensity);
    } else if (type === 'directional') {
      light = new THREE.DirectionalLight(color, intensity);
      light.position.set(x, y, z);
    } else if (type === 'point') {
      light = new THREE.PointLight(color, intensity, distance);
      light.position.set(x, y, z);
    }
    this.threeScene.add(light);
    return light;
  }

  // Speicher freigeben beim Szenenwechsel
  dispose() {
    this.threeScene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach(m => {
          if (m.map) m.map.dispose();
          m.dispose();
        });
      }
    });
    this.threeScene.clear();
    this.wallObjects = [];
    this.infoBoards = [];
    this.floorObjects = [];
    this._animatables = [];
  }
}
