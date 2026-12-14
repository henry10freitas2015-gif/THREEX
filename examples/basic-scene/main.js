import * as THREE from 'three';
import { createScene } from '../../scripts/scene.js';
import { createPerspectiveCamera } from '../../scripts/camera.js';
import { createRenderer, attachRenderer, observeResize } from '../../scripts/renderer.js';
import { addAmbientLighting, addDirectionalLight } from '../../scripts/lighting.js';
import { startAnimationLoop } from '../../scripts/animation.js';

const app = document.querySelector('#app');
const scene = createScene({ background: 0x101827 });
const camera = createPerspectiveCamera({ aspect: app.clientWidth / app.clientHeight, position: [3, 2.4, 4] });
const renderer = createRenderer({ shadows: true });
attachRenderer(renderer, app);
observeResize(renderer, camera, app);
addAmbientLighting(scene, { intensity: 0.8 });
addDirectionalLight(scene, { intensity: 2.2, position: [4, 6, 3], shadows: true });

const cube = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.3, 1.3), new THREE.MeshStandardMaterial({ color: 0x4f8cff, roughness: 0.35, metalness: 0.15 }));
cube.castShadow = true;
scene.add(cube);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshStandardMaterial({ color: 0x263449, roughness: 0.95 }));
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.8;
floor.receiveShadow = true;
scene.add(floor);
const grid = new THREE.GridHelper(20, 20, 0x61738c, 0x34445c);
grid.position.y = -0.79;
scene.add(grid);
startAnimationLoop(renderer, (dt) => { cube.rotation.x += dt * 0.35; cube.rotation.y += dt * 0.65; }, () => renderer.render(scene, camera));
