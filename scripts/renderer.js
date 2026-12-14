import * as THREE from 'three';

export function createRenderer({ antialias = true, alpha = false, shadows = false, maxPixelRatio = 2 } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias, alpha, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxPixelRatio));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = shadows;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  return renderer;
}

export function attachRenderer(renderer, container = document.body) {
  if (!container.contains(renderer.domElement)) container.appendChild(renderer.domElement);
  return renderer.domElement;
}

export function observeResize(renderer, camera, container = renderer.domElement.parentElement || window) {
  const resize = () => {
    const width = container === window ? window.innerWidth : container.clientWidth;
    const height = container === window ? window.innerHeight : container.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    if (camera.isPerspectiveCamera) camera.aspect = width / height;
    else if (camera.isOrthographicCamera) {
      const h = (camera.top - camera.bottom) / 2;
      camera.left = -h * width / height;
      camera.right = h * width / height;
    }
    camera.updateProjectionMatrix();
  };
  window.addEventListener('resize', resize);
  const observer = typeof ResizeObserver !== 'undefined' && container !== window ? new ResizeObserver(resize) : null;
  observer?.observe(container);
  resize();
  return () => { window.removeEventListener('resize', resize); observer?.disconnect(); };
}
