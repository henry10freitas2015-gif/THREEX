# Iluminação

## Tipos principais
- `AmbientLight`: iluminação uniforme simples.
- `HemisphereLight`: contribuição de céu e chão.
- `DirectionalLight`: luz distante com direção definida.
- `PointLight`: luz que irradia em todas as direções a partir de um ponto.
- `SpotLight`: cone de luz.

## Materiais
Materiais físicos como `MeshStandardMaterial` respondem à iluminação. `MeshBasicMaterial` não responde à luz e é útil para cores não iluminadas.

## Sombras
Sombras exigem `renderer.shadowMap.enabled = true`, luz compatível e `castShadow`/`receiveShadow` nos objetos. Sombras custam desempenho; habilite apenas quando agregarem valor.
