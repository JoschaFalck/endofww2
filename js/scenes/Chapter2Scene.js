// js/scenes/Chapter2Scene.js
// Kapitel 2: D-Day — Atlantikwall-Bunkeranlage, Normandie Juni 1944

import * as THREE from 'three';
import { BaseScene } from './BaseScene.js';

const loader = new THREE.TextureLoader();

export class Chapter2Scene extends BaseScene {
  build() {
    const scene = this.threeScene;

    // Atmosphäre: Sommermorgen
    scene.background = new THREE.Color(0x5dade2);
    scene.fog = new THREE.FogExp2(0x5dade2, 0.025);

    // Beleuchtung: helle Sonne
    this._addLight('ambient', 0x88aacc, 0.6);
    const sun = new THREE.DirectionalLight(0xfff5cc, 1.1);
    sun.position.set(10, 20, 5);
    scene.add(sun);

    // Sandboden
    this._addFloor(80, 80, 0xe8c97a);

    // Meer im Hintergrund
    const sea = new THREE.Mesh(
      new THREE.PlaneGeometry(80, 30),
      new THREE.MeshLambertMaterial({ color: 0x1a5276 })
    );
    sea.rotation.x = -Math.PI / 2;
    sea.position.set(0, 0.05, -30);
    scene.add(sea);

    // Horizont (Klippe/Küste)
    this._addBox(0, 1, -18, 80, 2, 1, 0xc2a050, false);

    // Hauptbunker
    this._addBunker(-8, -5);

    // Zweiter kleinerer Bunker
    this._addSmallBunker(6, -8);

    // Atlantikwall-Betonmauer (Küste)
    this._addBox(-5, 1, -12, 10, 2, 0.8, 0x9b9b88);
    this._addBox( 8, 0.8, -11, 6, 1.6, 0.8, 0x8a8a77);

    // Beach Obstacles — Czech Hedgehogs
    this._addHedgehog(-3, -2);
    this._addHedgehog( 1, -1);
    this._addHedgehog( 5, -3);
    this._addHedgehog(-6, -4);
    this._addHedgehog( 3, -5);

    // Stacheldraht (vereinfacht als flache Box)
    const wire = new THREE.Mesh(
      new THREE.BoxGeometry(14, 0.3, 0.1),
      new THREE.MeshLambertMaterial({ color: 0x555544 })
    );
    wire.position.set(-1, 0.15, -7);
    scene.add(wire);

    // Sandsäcke vor Bunker
    this._addSandbags(-10, -3);
    this._addSandbags( 5, -4);

    // ── Historische Fotos als großformatige Wandbilder ──
    // Foto 1: Luftbild der Landungsstrände — Bunker-Rückwand
    this._addPhotoWall(
      './assets/images/ch2/normandie_1.jpg',
      -8, 2.0, -7.9,   // an der Bunker-Rückseite
      7, 3.5,
      0
    );
    // Foto 2: Soldaten waten ans Ufer — seitlich im Sand, wie ein Mahnmal
    this._addPhotoWall(
      './assets/images/ch2/normandie_2.jpg',
      13.4, 2.0, -7,
      4.5, 3.5,
      -Math.PI / 2
    );

    // Boundary
    this._addBoundary();

    // 5 Infotafeln
    this._addInfoBoard(-4,  1,  'ch2_board1',  0.2);
    this._addInfoBoard( 3, -4,  'ch2_board2', -0.2);
    this._addInfoBoard(-6, -7,  'ch2_board3',  0.1);
    this._addInfoBoard( 7, -10, 'ch2_board4', -0.1);
    this._addInfoBoard( 0, -14, 'ch2_board5',  0.0);
  }

  _addPhotoWall(imgPath, x, y, z, w, h, rotY = 0) {
    const tex = loader.load(imgPath);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.MeshLambertMaterial({ map: tex, side: THREE.FrontSide });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotY;
    this.threeScene.add(mesh);
    return mesh;
  }

  _addBunker(x, z) {
    const color = 0x888875;
    // Hauptkörper
    this._addBox(x, 1.5, z, 8, 3, 6, color);
    // Schiessscharte (Vertiefung, nur optisch)
    const slot = new THREE.Mesh(
      new THREE.BoxGeometry(2, 0.6, 0.3),
      new THREE.MeshLambertMaterial({ color: 0x111111 })
    );
    slot.position.set(x, 2, z + 3.1);
    this.threeScene.add(slot);
    // Dach
    this._addBox(x, 3.2, z, 8.4, 0.4, 6.4, 0x777764);
    // Eingang
    this._addBox(x + 3, 0.9, z + 1, 2, 1.8, 0.3, 0x111111, false);
  }

  _addSmallBunker(x, z) {
    const color = 0x7a7a66;
    this._addBox(x, 1.2, z, 4, 2.4, 3.5, color);
    this._addBox(x, 2.5, z, 4.4, 0.3, 3.9, 0x666655);
    const slot = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 0.5, 0.3),
      new THREE.MeshLambertMaterial({ color: 0x111111 })
    );
    slot.position.set(x, 1.6, z + 1.75);
    this.threeScene.add(slot);
  }

  _addHedgehog(x, z) {
    const mat = new THREE.MeshLambertMaterial({ color: 0x555555, flatShading: true });
    const bar = new THREE.BoxGeometry(0.2, 2.0, 0.2);
    for (const angle of [0, Math.PI / 2.5, -Math.PI / 2.5]) {
      const m = new THREE.Mesh(bar, mat);
      m.position.set(x, 1.0, z);
      m.rotation.z = angle;
      this.threeScene.add(m);
      this.wallObjects.push(m);
    }
  }

  _addSandbags(x, z) {
    const mat = new THREE.MeshLambertMaterial({ color: 0xc8a060, flatShading: true });
    const geo = new THREE.SphereGeometry(0.35, 5, 4);
    for (let i = 0; i < 5; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x + i * 0.65, 0.35, z);
      m.scale.y = 0.7;
      this.threeScene.add(m);
    }
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x + 0.32 + i * 0.65, 0.7, z);
      m.scale.y = 0.7;
      this.threeScene.add(m);
    }
    // Als Wall-Objekt (vereinfachte Kollision)
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(3.5, 1.0, 0.8),
      new THREE.MeshLambertMaterial({ visible: false })
    );
    wall.position.set(x + 1.3, 0.5, z);
    this.threeScene.add(wall);
    this.wallObjects.push(wall);
  }

  _addBoundary() {
    const invisible = new THREE.MeshLambertMaterial({ visible: false });
    const h = 6, t = 0.5;
    const add = (x, z, w, d) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), invisible);
      m.position.set(x, h / 2, z);
      this.threeScene.add(m);
      this.wallObjects.push(m);
    };
    add(-14, -7, t, 24);
    add( 14, -7, t, 24);
    add(  0,  4, 28, t);
    add(  0,-18, 28, t);
  }
}
