# Câmeras

## PerspectiveCamera
A câmera em perspectiva simula a redução aparente com a distância. Parâmetros: campo de visão vertical em graus, proporção largura/altura, plano próximo e plano distante.

## OrthographicCamera
Mantém o tamanho aparente dos objetos independentemente da distância. Útil para CAD, pixel art 3D e vistas isométricas.

## Orientação
A câmera aponta para -Z por padrão. Use `camera.lookAt(x, y, z)` para mirar um ponto. Após alterar a proporção da janela, atualize `camera.aspect` e `camera.updateProjectionMatrix()`.

## Dicas
Escolha planos near/far próximos do necessário para melhorar a precisão do depth buffer. Não use far excessivamente grande sem necessidade.
