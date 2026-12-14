import * as THREE from 'three';

export function addAmbientLighting(scene, { color = 0xffffff, intensity = 0.45 } = {}) {
  const light = new THREE.HemisphereLight(color, 0x667080, intensity);
  scene.add(light);
  return light;
}
export function addDirectionalLight(scene, { color = 0xffffff, intensity = 2, position = [5, 8, 4], shadows = false } = {}) {
  const light = new THREE.DirectionalLight(color, intensity);
  light.position.set(...position);
  light.castShadow = shadows;
  if (shadows) {
    light.shadow.mapSize.set(1024, 1024);
    light.shadow.camera.near = 0.5;
    light.shadow.camera.far = 30;
  }
  scene.add(light);
  return light;
}
export function addPointLight(scene, { color = 0xffffff, intensity = 20, distance = 30, position = [0, 3, 0] } = {}) {
  const light = new THREE.PointLight(color, intensity, distance);
  light.position.set(...position);
  scene.add(light);
  return light;
}
