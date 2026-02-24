// js/scenes/Chapter3Scene.js
// Kapitel 3: Berlin 1945 — Reichstagsruine, April/Mai 1945

import * as THREE from 'three';
import { BaseScene } from './BaseScene.js';

const loader = new THREE.TextureLoader();

export class Chapter3Scene extends BaseScene {
  constructor(camera) {
    super(camera);
    this._flagMesh = null;
    this._fireLights = [];
    this._t = 0;
  }

  build() {
    const scene = this.threeScene;

    // Atmosphäre: Feuerhimmel
    scene.background = new THREE.Color(0x4a2200);
    scene.fog = new THREE.FogExp2(0x4a2200, 0.035);

    // Beleuchtung
    this._addLight('ambient', 0x331100, 0.5);
    const fire1 = new THREE.PointLight(0xff4400, 2.5, 20);
    fire1.position.set(-10, 5, 0);
    scene.add(fire1);
    this._fireLights.push(fire1);
    const fire2 = new THREE.PointLight(0xff3300, 2.0, 15);
    fire2.position.set(10, 4, -5);
    scene.add(fire2);
    this._fireLights.push(fire2);

    // Boden (Pflaster, beschädigt)
    this._addFloor(60, 60, 0x666655);

    // Reichstag-Fassade (stilisiert)
    this._addReichstagFassade();

    // Trümmer
    this._addRubble(-6, -3);
    this._addRubble( 4, -8);
    this._addRubble(-2, -11);
    this._addRubble( 7, -4);
    this._addRubble(-8, -9);

    // Sandsackbarrikade
    this._addSandbagWall(0, -5, 5);

    // Sowjetische Fahne (animiert)
    this._addFlag(3, 0, -10);

    // ── Historische Fotos als Wandgemälde ──
    // Foto 1: Zerstörte Berliner Straße — in der Reichstagsfassade eingelassen
    this._addPhotoWall(
      './assets/images/ch3/berlin_1.jpg',
      -5, 3.0, -15.2,   // in der Fassadenwand
      7, 4.5,
      0
    );
    // Foto 2: Sowjetsoldat vor dem Reichstag — an der linken Seitenwand
    this._addPhotoWall(
      './assets/images/ch3/berlin_2.jpg',
      -12.4, 3.0, -7,
      5, 4,
      Math.PI / 2
    );

    // Grenzwände
    this._addBoundary();

    // 5 Infotafeln
    this._addInfoBoard(-5,  2,  'ch3_board1',  0.15);
    this._addInfoBoard( 4, -3,  'ch3_board2', -0.15);
    this._addInfoBoard(-3, -7,  'ch3_board3',  0.1);
    this._addInfoBoard( 5, -11, 'ch3_board4', -0.1);
    this._addInfoBoard( 0, -15, 'ch3_board5',  0.0);

    this._animatables.push((d) => this._update(d));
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

  _addReichstagFassade() {
    const color = 0x887766;
    const darkColor = 0x443322;

    // Hauptfassade (beschädigt)
    this._addBox(0, 4, -16, 20, 8, 1.5, color);

    // Säulen (beschädigt)
    for (let i = -3; i <= 3; i++) {
      const h = 5 + Math.random() * 2;
      this._addBox(i * 2.5, h / 2, -15.3, 0.7, h, 0.7, darkColor);
    }

    // Bogen / Giebel (vereinfacht)
    this._addBox(0, 9, -16, 12, 2, 1.2, color);
    this._addBox(0, 10.5, -16, 8, 1, 1.2, color);

    // Eingang (dunkle Öffnung)
    const door = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 4, 0.5),
      new THREE.MeshLambertMaterial({ color: 0x111111 })
    );
    door.position.set(0, 2, -15.7);
    this.threeScene.add(door);

    // Eingestürzte Wand (schräg)
    const rubbleWall = new THREE.Mesh(
      new THREE.BoxGeometry(5, 4, 0.8),
      new THREE.MeshLambertMaterial({ color: 0x776655, flatShading: true })
    );
    rubbleWall.position.set(6, 1.5, -13);
    rubbleWall.rotation.z = 0.3;
    rubbleWall.rotation.y = 0.2;
    this.threeScene.add(rubbleWall);
    this.wallObjects.push(rubbleWall);
  }

  _addRubble(x, z) {
    const colors = [0x887766, 0x665544, 0x998877];
    for (let i = 0; i < 5; i++) {
      const w = 0.3 + Math.random() * 1.0;
      const h = 0.2 + Math.random() * 0.6;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, w * 0.8),
        new THREE.MeshLambertMaterial({ color, flatShading: true })
      );
      m.position.set(x + (Math.random() - 0.5) * 3, h / 2, z + (Math.random() - 0.5) * 3);
      m.rotation.y = Math.random() * Math.PI;
      this.threeScene.add(m);
    }
  }

  _addSandbagWall(x, z, count) {
    const mat = new THREE.MeshLambertMaterial({ color: 0x887744, flatShading: true });
    const geo = new THREE.SphereGeometry(0.38, 5, 4);
    for (let i = 0; i < count; i++) {
      for (let row = 0; row < 2; row++) {
        const m = new THREE.Mesh(geo, mat);
        m.position.set(x - (count / 2 - i) * 0.72 + row * 0.36, 0.38 + row * 0.6, z);
        m.scale.y = 0.7;
        this.threeScene.add(m);
      }
    }
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(count * 0.75, 1.0, 0.8),
      new THREE.MeshLambertMaterial({ visible: false })
    );
    wall.position.set(x, 0.5, z);
    this.threeScene.add(wall);
    this.wallObjects.push(wall);
  }

  _addFlag(x, y, z) {
    // Fahnenmast
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 8, 8),
      new THREE.MeshLambertMaterial({ color: 0x888888 })
    );
    pole.position.set(x, y + 4, z);
    this.threeScene.add(pole);

    // Rote Fahne
    this._flagMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.8, 1.0),
      new THREE.MeshLambertMaterial({ color: 0xcc0000, side: THREE.DoubleSide })
    );
    this._flagMesh.position.set(x + 0.9, y + 7.5, z);
    this.threeScene.add(this._flagMesh);
  }

  _addBoundary() {
    const invisible = new THREE.MeshLambertMaterial({ visible: false });
    const h = 8, t = 0.5;
    const add = (x, z, w, d) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), invisible);
      m.position.set(x, h / 2, z);
      this.threeScene.add(m);
      this.wallObjects.push(m);
    };
    add(-13, -6, t, 26);
    add( 13, -6, t, 26);
    add(  0,  5, 26, t);
    add(  0,-18, 26, t);
  }

  _update(delta) {
    this._t += delta;
    if (this._flagMesh) {
      this._flagMesh.rotation.y = Math.sin(this._t * 1.5) * 0.3;
    }
    for (let i = 0; i < this._fireLights.length; i++) {
      const fl = this._fireLights[i];
      fl.intensity = 2.0 + Math.sin(this._t * 4.1 + i * 1.7) * 0.6
                        + Math.sin(this._t * 9.3 + i * 3.1) * 0.3;
    }
  }
}
