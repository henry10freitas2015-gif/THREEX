import * as THREE from 'three';

export const geometries = {
  box: (w = 1, h = 1, d = 1) => new THREE.BoxGeometry(w, h, d),
  sphere: (r = 0.5, widthSegments = 32, heightSegments = 20) => new THREE.SphereGeometry(r, widthSegments, heightSegments),
  plane: (w = 10, h = 10) => new THREE.PlaneGeometry(w, h),
  cylinder: (rt = 0.5, rb = 0.5, h = 1, segments = 24) => new THREE.CylinderGeometry(rt, rb, h, segments),
  cone: (r = 0.5, h = 1, segments = 24) => new THREE.ConeGeometry(r, h, segments),
  torus: (r = 0.5, tube = 0.15, radial = 12, tubular = 48) => new THREE.TorusGeometry(r, tube, radial, tubular)
};

export function createMesh(geometry, material, { position = [0, 0, 0], castShadow = true, receiveShadow = true } = {}) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  return mesh;
}

export function createAxes(size = 3) { return new THREE.AxesHelper(size); }
export function createGrid(size = 10, divisions = 10) { return new THREE.GridHelper(size, divisions); }
