// js/main.js
// Bootstrap: Three.js Renderer, Camera, alle Systeme initialisieren

import * as THREE from 'three';
import { SceneManager }     from './engine/SceneManager.js';
import { PlayerController } from './engine/PlayerController.js';
import { CollisionSystem }  from './engine/CollisionSystem.js';
import { InfoBoardSystem }  from './engine/InfoBoardSystem.js';
import { UIManager }        from './engine/UIManager.js';
import { gameState }        from './state/GameState.js';

// ── Renderer ────────────────────────────────────────────────────
const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// ── Kamera ──────────────────────────────────────────────────────
const camera = new THREE.PerspectiveCamera(
  72,
  window.innerWidth / window.innerHeight,
  0.1,
  120
);
camera.position.set(0, 1.7, 0);

// ── Systeme ─────────────────────────────────────────────────────
const sceneManager    = new SceneManager(renderer, camera);
const player          = new PlayerController(camera, canvas);
const collision       = new CollisionSystem();
const infoBoardSystem = new InfoBoardSystem(camera);
const uiManager       = new UIManager(gameState, sceneManager, player, infoBoardSystem);

uiManager.setCollisionSystem(collision);

// ── Render-Frame-Callback: Physik ───────────────────────────────
// (Kollision und Spieler-Update werden im UIManager.onFrame behandelt,
//  der vom SceneManager aufgerufen wird)
sceneManager.onFrame = (delta) => {
  if (gameState.current !== 'PLAYING') return;

  player.update(delta);

  if (sceneManager.scene) {
    collision.resolve(player.position, sceneManager.scene.wallObjects);
    // Y-Position fixieren (kein Fallen)
    player.position.y = 1.7;
    // Infotafel-Nähe prüfen
    const hasNearby = infoBoardSystem.update(player.position);
    uiManager.hud.showInteractHint(hasNearby);
  }
};

// ── Responsive Resize ────────────────────────────────────────────
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ── Startbildschirm ──────────────────────────────────────────────
uiManager.showMainMenu();
