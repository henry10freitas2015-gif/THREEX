import * as THREE from 'three';

export function createStandardMaterial({ color = 0x4f8cff, roughness = 0.65, metalness = 0.05, ...options } = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...options });
}
export function createBasicMaterial({ color = 0xffffff, ...options } = {}) {
  return new THREE.MeshBasicMaterial({ color, ...options });
}
export function createPhysicalMaterial({ color = 0xffffff, roughness = 0.25, metalness = 0, clearcoat = 0.5, ...options } = {}) {
  return new THREE.MeshPhysicalMaterial({ color, roughness, metalness, clearcoat, ...options });
}
export function setMaterialColor(material, color) {
  if (!material?.color) throw new TypeError('O material não possui propriedade color.');
  material.color.set(color);
}
