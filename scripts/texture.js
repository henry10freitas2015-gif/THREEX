import * as THREE from 'three';

export function loadTexture(url, { color = false, wrap = THREE.ClampToEdgeWrapping } = {}) {
  return new Promise((resolve, reject) => {
    new THREE.TextureLoader().load(url, (texture) => {
      texture.wrapS = wrap;
      texture.wrapT = wrap;
      if (color) texture.colorSpace = THREE.SRGBColorSpace;
      resolve(texture);
    }, undefined, reject);
  });
}

export function configureTexture(texture, { repeat = [1, 1], color = false, flipY = true } = {}) {
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(...repeat);
  texture.flipY = flipY;
  if (color) texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
