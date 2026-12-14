import * as THREE from 'three';

export function createPerspectiveCamera({ fov = 60, aspect = 1, near = 0.1, far = 100, position = [4, 3, 6], target = [0, 0, 0] } = {}) {
  const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
  camera.position.set(...position);
  camera.lookAt(...target);
  return camera;
}

export function createOrthographicCamera({ size = 5, aspect = 1, near = 0.1, far = 100, position = [5, 5, 5], target = [0, 0, 0] } = {}) {
  const halfH = size / 2;
  const halfW = halfH * aspect;
  const camera = new THREE.OrthographicCamera(-halfW, halfW, halfH, -halfH, near, far);
  camera.position.set(...position);
  camera.lookAt(...target);
  return camera;
}

export function resizeCamera(camera, width, height) {
  const aspect = Math.max(width, 1) / Math.max(height, 1);
  if (camera.isPerspectiveCamera) camera.aspect = aspect;
  else if (camera.isOrthographicCamera) {
    const halfH = (camera.top - camera.bottom) / 2;
    camera.left = -halfH * aspect;
    camera.right = halfH * aspect;
  }
  camera.updateProjectionMatrix();
}
