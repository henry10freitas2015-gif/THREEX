# Esqueletos e personagens

Uma hierarquia de ossos define transformações relativas. `Skeleton` e `SkinnedMesh` associam uma malha a ossos por meio de índices e pesos. Para personagens simples, uma hierarquia de `Group` e `Mesh` pode ser suficiente.

## Rigging
Planeje nomes e hierarquia antes de animar. Cada vértice de uma malha deformável recebe índices de ossos e pesos normalizados. Em modelos GLTF, o rig pode vir pronto.

## Animação
Use `AnimationMixer` para clipes importados. Para movimentos procedurais, atualize as rotações dos ossos com funções contínuas e delta de tempo.
