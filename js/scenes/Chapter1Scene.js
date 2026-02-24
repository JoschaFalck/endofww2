// js/scenes/Chapter1Scene.js
// Kapitel 1: Stalingrad — Ruinierte Stadtstraße, Winter 1942/43

import * as THREE from 'three';
import { BaseScene } from './BaseScene.js';

const loader = new THREE.TextureLoader();

export class Chapter1Scene extends BaseScene {
  constructor(camera) {
    super(camera);
    this._fireLights = [];
    this._fireTime = 0;
  }

  build() {
    const scene = this.threeScene;

    // Atmosphäre
    scene.background = new THREE.Color(0x7a8a99);
    scene.fog = new THREE.FogExp2(0x7a8a99, 0.04);

    // Boden (Schnee)
    this._addFloor(60, 60, 0xdde8f0);

    // Beleuchtung
    this._addLight('ambient', 0x334455, 0.7);
    const sun = new THREE.DirectionalLight(0x99aabb, 0.5);
    sun.position.set(-10, 15, -5);
    scene.add(sun);

    // Feuerlicht
    const fire1 = new THREE.PointLight(0xff5500, 2.0, 12);
    fire1.position.set(-4, 1.5, -6);
    scene.add(fire1);
    this._fireLights.push(fire1);

    const fire2 = new THREE.PointLight(0xff4400, 1.5, 8);
    fire2.position.set(6, 1, -9);
    scene.add(fire2);
    this._fireLights.push(fire2);

    // Straße (dunklere Spur)
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(6, 30),
      new THREE.MeshLambertMaterial({ color: 0x888880 })
    );
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0.01, 0);
    scene.add(road);

    // Ruinen links
    this._addRuin(-7, -2, 8, 4, 0.5, 0x665544);
    this._addRuin(-9, -8, 5, 6, 0.5, 0x554433);
    this._addRuin(-6, -14, 7, 3, 0.5, 0x776655);
    this._addRuinFragment(-8, -5, 1.5, 2, 0.4, 0x554433);

    // Ruinen rechts
    this._addRuin(7, -3, 9, 5, 0.5, 0x665544);
    this._addRuin(9, -10, 6, 4, 0.5, 0x554433);
    this._addRuin(8, -16, 7, 3, 0.5, 0x776655);

    // ── Historische Fotos als Wandgemälde ──
    // Foto 1: Deutsche Panzer im Schnee — große Ruinenwand links
    this._addPhotoWall(
      './assets/images/ch1/stalingrad_1.jpg',
      -8.8, 2.5, -8,   // x, y, z
      6, 4,              // Breite, Höhe
      0                  // Rotation Y
    );
    // Foto 2: Sowjetsoldat mit roter Flagge — Ruinenwand rechts
    this._addPhotoWall(
      './assets/images/ch1/stalingrad_2.jpg',
      8.8, 2.5, -11,
      6, 4,
      Math.PI
    );

    // Trümmer auf der Straße
    this._addBox(1, 0.3, -5, 1.2, 0.6, 0.8, 0x888880, false);
    this._addBox(-1.5, 0.2, -9, 0.8, 0.4, 1.0, 0x999988, false);
    this._addBox(2, 0.25, -13, 1.5, 0.5, 0.6, 0x777766, false);

    // Panzerruine (T-34 vereinfacht)
    this._addTankWreck(4, 0, -7);

    // Abgrenzungswände (unsichtbar, damit Spieler nicht aus der Szene läuft)
    this._addBoundary();

    // 5 Infotafeln
    this._addInfoBoard(-5, -2,  'ch1_board1', Math.PI * 0.1);
    this._addInfoBoard( 4, -5,  'ch1_board2', -Math.PI * 0.15);
    this._addInfoBoard(-4, -10, 'ch1_board3', Math.PI * 0.05);
    this._addInfoBoard( 5, -13, 'ch1_board4', -Math.PI * 0.1);
    this._addInfoBoard( 0, -17, 'ch1_board5', 0);  // Exit-Trigger (letztes Board)

    // Animations-Update registrieren
    this._animatables.push((delta) => this._updateFire(delta));
  }

  _addRuin(x, z, width, height, depth, color) {
    // Hauptwand
    this._addBox(x, height / 2, z, width, height, depth, color);
    // Abgebrochene Ecke
    const fragH = height * 0.4 + Math.random() * height * 0.3;
    this._addBox(x + width * 0.4, fragH / 2, z, width * 0.2, fragH, depth * 1.1, color);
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

  _addRuinFragment(x, z, w, h, d, color) {
    const mesh = this._addBox(x, h / 2, z, w, h, d, color);
    mesh.rotation.y = Math.random() * 0.3;
    return mesh;
  }

  _addTankWreck(x, y, z) {
    const color = 0x556655;
    // Rumpf
    this._addBox(x, y + 0.6, z, 3.5, 0.9, 1.8, color, false);
    // Turm
    this._addBox(x + 0.3, y + 1.3, z, 1.4, 0.6, 1.2, 0x445544, false);
    // Kanonenrohr (schief, kaputt)
    const barrel = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.15, 0.15),
      new THREE.MeshLambertMaterial({ color: 0x333333 })
    );
    barrel.position.set(x + 1.3, y + 1.5, z - 0.2);
    barrel.rotation.z = -0.3;
    this.threeScene.add(barrel);
    // Gleiskette
    this._addBox(x, y + 0.15, z + 0.95, 3.5, 0.3, 0.2, 0x333333, false);
    this._addBox(x, y + 0.15, z - 0.95, 3.5, 0.3, 0.2, 0x333333, false);
  }

  _addBoundary() {
    const h = 6, t = 0.5;
    // Unsichtbare Wände als transparente Boxen
    const invisible = new THREE.MeshLambertMaterial({ visible: false });
    const add = (x, z, w, d) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), invisible);
      m.position.set(x, h / 2, z);
      this.threeScene.add(m);
      this.wallObjects.push(m);
    };
    add(-12, -8, t, 20);   // linke Grenze
    add( 12, -8, t, 20);   // rechte Grenze
    add(  0,  3, 24, t);   // hintere Grenze (Startseite)
    add(  0,-20, 24, t);   // vordere Grenze (Ende)
  }

  _updateFire(delta) {
    this._fireTime += delta;
    for (let i = 0; i < this._fireLights.length; i++) {
      const fl = this._fireLights[i];
      fl.intensity = 1.5 + Math.sin(this._fireTime * 3.7 + i * 2.1) * 0.5
                        + Math.sin(this._fireTime * 7.3 + i * 1.4) * 0.25;
    }
  }
}
