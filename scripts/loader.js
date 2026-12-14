import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';

export function loadGLTF(url) {
  const loader = new GLTFLoader();
  return loader.loadAsync(url);
}
export function loadOBJ(url) {
  const loader = new OBJLoader();
  return loader.loadAsync(url);
}
export async function loadSTL(url, material) {
  const loader = new STLLoader();
  const geometry = await loader.loadAsync(url);
  const { Mesh } = await import('three');
  const { MeshStandardMaterial } = await import('three');
  return new Mesh(geometry, material || new MeshStandardMaterial({ color: 0x9aa4b2 }));
}
