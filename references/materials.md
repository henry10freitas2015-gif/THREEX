# Materiais

`MeshStandardMaterial` usa fluxo PBR e é uma escolha geral para superfícies realistas. `MeshPhysicalMaterial` acrescenta recursos como clearcoat e transmissão, com custo maior. `MeshLambertMaterial` e `MeshPhongMaterial` são modelos mais simples/legados. `MeshBasicMaterial` ignora iluminação.

Propriedades comuns: `color`, `roughness`, `metalness`, `map`, `normalMap`, `roughnessMap`, `metalnessMap`, `transparent`, `opacity` e `side`.

As texturas devem ter dimensões adequadas e configurações de cor corretas. Para mapas de cor, use `texture.colorSpace = THREE.SRGBColorSpace`.
