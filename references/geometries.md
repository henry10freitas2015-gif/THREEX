# Geometrias

Geometrias descrevem vértices, índices, normais, UVs e atributos. Three.js inclui primitivas como `BoxGeometry`, `SphereGeometry`, `PlaneGeometry`, `CylinderGeometry`, `ConeGeometry`, `TorusGeometry` e `CapsuleGeometry`.

## Escolha
- Caixa: arquitetura e formas rígidas.
- Esfera: planetas e volumes arredondados.
- Plano: chão e superfícies.
- Cilindro: colunas e rodas.
- BufferGeometry: malhas personalizadas.

## Desempenho
Reduza segmentos quando a silhueta permitir. Reutilize a mesma geometria entre objetos. Para malhas personalizadas, calcule normais com `computeVertexNormals()` e descarte buffers que não serão usados.
