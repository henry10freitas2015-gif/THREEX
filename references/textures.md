# Texturas

Texturas são imagens mapeadas sobre a superfície por coordenadas UV. O material pode usar `map`, `normalMap`, `roughnessMap`, `metalnessMap`, `aoMap` e `emissiveMap`.

## Carregamento
Use `TextureLoader.load(url, onLoad, onProgress, onError)` ou `loadAsync`. Trate erros e mantenha URLs relativas à página ou ao módulo de forma explícita.

## Cor e memória
Mapas de cor normalmente usam `SRGBColorSpace`; mapas de dados como normal e roughness não. Reduza resolução e tamanho de arquivo para dispositivos móveis. Libere a textura com `dispose()`.
