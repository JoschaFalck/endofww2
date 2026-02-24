// js/scenes/Chapter4Scene.js
// Kapitel 4: Kapitulation — Konferenzzimmer Karlshorst, 8. Mai 1945

import * as THREE from 'three';
import { BaseScene } from './BaseScene.js';

const loader = new THREE.TextureLoader();

export class Chapter4Scene extends BaseScene {
  build() {
    const scene = this.threeScene;

    // Innenraum: warmes Tageslicht
    scene.background = new THREE.Color(0xc8b090);
    scene.fog = new THREE.Fog(0xc8b090, 15, 30);

    // Beleuchtung
    this._addLight('ambient', 0xddcc99, 0.8);
    const window1 = new THREE.PointLight(0xfff0cc, 1.8, 15);
    window1.position.set(-5, 3, -3);
    scene.add(window1);
    const window2 = new THREE.PointLight(0xfff0cc, 1.5, 12);
    window2.position.set(5, 3, -3);
    scene.add(window2);

    // Raum-Wände
    this._buildRoom();

    // Großer Konferenztisch
    this._addTable();

    // Stühle rund um den Tisch
    this._addChairs();

    // Fahnen (links: Deutschland, rechts: Alliierte)
    this._addFlags();

    // Fenster (helles Licht von draußen)
    this._addWindows();

    // Dokument auf dem Tisch
    this._addDocument();

    // ── Historische Fotos als gerahmte Wandbilder ──
    // Nürnberger Prozesse — linke Wand, prominent platziert
    this._addFramedPhoto(
      './assets/images/ch4/nuernberg.jpg',
      -10.6, 2.2, -4,
      3.8, 2.6,
      Math.PI / 2
    );
    // UN-Gründung — rechte Wand
    this._addFramedPhoto(
      './assets/images/ch4/uno.jpg',
      10.6, 2.2, -4,
      3.8, 2.0,
      -Math.PI / 2
    );

    // 5 Infotafeln
    this._addInfoBoard(-4,  2,  'ch4_board1',  0.3);
    this._addInfoBoard( 4,  1,  'ch4_board2', -0.3);
    this._addInfoBoard(-4, -5,  'ch4_board3',  0.2);
    this._addInfoBoard( 4, -5,  'ch4_board4', -0.2);
    this._addInfoBoard( 0, -9,  'ch4_board5',  0.0);
  }

  _addFramedPhoto(imgPath, x, y, z, w, h, rotY = 0) {
    // Rahmen (etwas größer als das Bild)
    const frameMat = new THREE.MeshLambertMaterial({ color: 0x3a2510 });
    const frame = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.18, h + 0.18), frameMat);
    frame.position.set(x, y, z);
    frame.rotation.y = rotY;
    this.threeScene.add(frame);

    // Foto
    const tex = loader.load(imgPath);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.MeshLambertMaterial({ map: tex, side: THREE.FrontSide });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    // Minimal vor dem Rahmen (verhindert Z-fighting)
    const offset = new THREE.Vector3(0, 0, 0.01);
    offset.applyEuler(new THREE.Euler(0, rotY, 0));
    mesh.position.set(x + offset.x, y, z + offset.z);
    mesh.rotation.y = rotY;
    this.threeScene.add(mesh);
    return mesh;
  }

  _buildRoom() {
    const wallColor = 0xc4a87a;
    const floorColor = 0x8a6a40;
    const ceilingColor = 0xd8c8a8;

    // Boden
    this._addFloor(22, 18, floorColor);

    // Decke
    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(22, 18),
      new THREE.MeshLambertMaterial({ color: ceilingColor })
    );
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = 4;
    this.threeScene.add(ceiling);

    // Wände
    this._addBox( 0,  2, -9, 22, 4, 0.3, wallColor); // hinten
    this._addBox( 0,  2,  9, 22, 4, 0.3, wallColor); // vorne
    this._addBox(-11, 2,  0,  0.3, 4, 18, wallColor); // links
    this._addBox( 11, 2,  0,  0.3, 4, 18, wallColor); // rechts

    // Sockelleisten
    const skirtColor = 0x6a4a25;
    this._addBox( 0, 0.1,  -9, 22, 0.2, 0.31, skirtColor, false);
    this._addBox( 0, 0.1,   9, 22, 0.2, 0.31, skirtColor, false);
    this._addBox(-11, 0.1,  0,  0.31, 0.2, 18, skirtColor, false);
    this._addBox( 11, 0.1,  0,  0.31, 0.2, 18, skirtColor, false);
  }

  _addTable() {
    const tableColor = 0x6a4020;
    // Tischplatte
    this._addBox(0, 0.9, -2, 8, 0.12, 3.0, tableColor, false);
    // Tischbeine
    for (const [x, z] of [[-3.7, -3.3], [3.7, -3.3], [-3.7, -0.7], [3.7, -0.7]]) {
      this._addBox(x, 0.45, z, 0.15, 0.9, 0.15, 0x553010, false);
    }
  }

  _addChairs() {
    const chairColor = 0x553010;
    const seatColor  = 0x8a1a1a;
    const addChair = (x, z, rotY) => {
      const seat = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 0.06, 0.55),
        new THREE.MeshLambertMaterial({ color: seatColor })
      );
      seat.position.set(x, 0.52, z);
      seat.rotation.y = rotY;
      this.threeScene.add(seat);

      const back = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 0.6, 0.06),
        new THREE.MeshLambertMaterial({ color: chairColor })
      );
      back.position.set(
        x + Math.sin(rotY) * 0.25,
        0.82,
        z + Math.cos(rotY) * 0.25
      );
      back.rotation.y = rotY;
      this.threeScene.add(back);
    };

    // Stühle an der hinteren Tischseite
    for (let i = -2; i <= 2; i++) {
      addChair(i * 1.3, -3.9, Math.PI);
    }
    // Stühle an der vorderen Tischseite
    for (let i = -2; i <= 2; i++) {
      addChair(i * 1.3, -0.1, 0);
    }
  }

  _addFlags() {
    const addFlag = (x, z, color1, color2, color3) => {
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 3.5, 8),
        new THREE.MeshLambertMaterial({ color: 0xccaa55 })
      );
      pole.position.set(x, 1.75, z);
      this.threeScene.add(pole);

      const colors = [color1, color2, color3];
      for (let i = 0; i < 3; i++) {
        const stripe = new THREE.Mesh(
          new THREE.PlaneGeometry(0.9, 0.33),
          new THREE.MeshLambertMaterial({ color: colors[i], side: THREE.DoubleSide })
        );
        stripe.position.set(x + 0.45, 2.8 - i * 0.33, z);
        this.threeScene.add(stripe);
      }
    };

    // Deutsches Fähnlein (schwarz/rot/gold) — links
    addFlag(-9, -6, 0x111111, 0xcc1111, 0xddaa00);

    // Sowjetisch (rot) — rechts hinten
    const sovietPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 3.5, 8),
      new THREE.MeshLambertMaterial({ color: 0xccaa55 })
    );
    sovietPole.position.set(9, 1.75, -6);
    this.threeScene.add(sovietPole);
    const sovietFlag = new THREE.Mesh(
      new THREE.PlaneGeometry(0.9, 1.0),
      new THREE.MeshLambertMaterial({ color: 0xcc0000, side: THREE.DoubleSide })
    );
    sovietFlag.position.set(9.45, 2.7, -6);
    this.threeScene.add(sovietFlag);

    // Britisch (blau/rot) — rechts
    addFlag(9, -4, 0x003399, 0xcc0000, 0xffffff);

    // Amerikanisch (rot/weiß) — rechts vorne
    addFlag(9, -2, 0xcc0000, 0xffffff, 0x003399);
  }

  _addWindows() {
    const windowColor = 0xfff5cc;
    // Fenster in der hinteren Wand
    for (const x of [-4, 0, 4]) {
      const win = new THREE.Mesh(
        new THREE.PlaneGeometry(1.4, 2.0),
        new THREE.MeshLambertMaterial({ color: windowColor, emissive: 0xfff5cc, emissiveIntensity: 0.5 })
      );
      win.position.set(x, 2.2, -8.85);
      this.threeScene.add(win);
    }
  }

  _addDocument() {
    const doc = new THREE.Mesh(
      new THREE.PlaneGeometry(0.5, 0.65),
      new THREE.MeshLambertMaterial({ color: 0xf5f0e8 })
    );
    doc.rotation.x = -Math.PI / 2;
    doc.position.set(0, 0.97, -2.5);
    this.threeScene.add(doc);
  }
}
