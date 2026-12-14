import * as THREE from 'three';

export function createClock() { return new THREE.Clock(); }

/** Cria um loop com delta em segundos e função de limpeza. */
export function startAnimationLoop(renderer, update, render) {
  const clock = new THREE.Clock();
  let active = true;
  renderer.setAnimationLoop(() => {
    if (!active) return;
    const delta = Math.min(clock.getDelta(), 0.05);
    update?.(delta, clock.elapsedTime);
    render?.();
  });
  return () => {
    active = false;
    renderer.setAnimationLoop(null);
  };
}

export function rotateObject(object, speed = 1) {
  return (delta) => { object.rotation.y += speed * delta; };
}

export function lerp(a, b, t) { return a + (b - a) * THREE.MathUtils.clamp(t, 0, 1); }
