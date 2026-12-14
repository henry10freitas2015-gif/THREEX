import * as THREE from 'three';

/** Exporta a cena para JSON nativo do Three.js. */
export function exportSceneJSON(scene, { pretty = true } = {}) {
  return JSON.stringify(scene.toJSON(), null, pretty ? 2 : 0);
}

/** Faz download de texto no navegador. */
export function downloadText(filename, content, type = 'application/json') {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Renderiza uma imagem PNG do canvas atual. */
export function downloadRendererPNG(renderer, filename = 'threex-render.png') {
  const url = renderer.domElement.toDataURL('image/png');
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
}
