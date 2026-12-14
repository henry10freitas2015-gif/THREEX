import * as THREE from 'three';

/** Cria uma cena com cor de fundo e neblina opcionais. */
export function createScene({ background = 0x202532, fog = null } = {}) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(background);
  if (fog) scene.fog = new THREE.Fog(fog.color ?? background, fog.near ?? 10, fog.far ?? 80);
  return scene;
}

/** Adiciona um objeto e retorna o próprio objeto para encadeamento. */
export function addObject(scene, object) {
  if (!scene || !object?.isObject3D) throw new TypeError('scene e um Object3D são obrigatórios.');
  scene.add(object);
  return object;
}

/** Remove um objeto e, opcionalmente, libera seus recursos. */
export function removeObject(scene, object, { dispose = false } = {}) {
  scene.remove(object);
  if (dispose) {
    object.traverse((child) => {
      child.geometry?.dispose?.();
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      materials.filter(Boolean).forEach((material) => {
        for (const value of Object.values(material)) if (value?.isTexture) value.dispose();
        material.dispose?.();
      });
    });
  }
}
