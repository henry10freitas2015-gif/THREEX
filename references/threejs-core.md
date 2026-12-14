# Núcleo do Three.js

## Conceitos
- `Scene`: contêiner de objetos, luzes e câmeras.
- `PerspectiveCamera`: projeção em perspectiva.
- `WebGLRenderer`: desenha a cena usando WebGL.
- `Object3D`: base de objetos com posição, rotação, escala e hierarquia.
- `Mesh`: combina geometria e material.

## Ciclo mínimo
Crie cena, câmera, renderizador, adicione objetos e execute `renderer.setAnimationLoop(() => renderer.render(scene, camera))`.

## Unidades
Three.js não impõe metros. Escolha uma escala consistente para o projeto. `position`, `scale` e dimensões de geometrias usam essa escala.

## Boas práticas
Use módulos ES, mantenha referências aos recursos e chame `dispose()` quando não forem mais necessários. Evite criar geometrias ou materiais dentro do loop de renderização.
