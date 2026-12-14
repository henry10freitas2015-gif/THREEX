# Animação

Use `renderer.setAnimationLoop` como ciclo de renderização. `Clock` ou `Timer` pode fornecer delta de tempo. Multiplique velocidades pelo delta para manter movimento consistente entre taxas de quadros.

Animações podem alterar `position`, `rotation`, `scale`, propriedades de materiais ou ossos. Para personagens complexos, use `AnimationMixer`, `AnimationClip` e `KeyframeTrack`.

Evite depender de um número fixo de pixels por quadro. Pause ou reduza trabalho quando a página não estiver visível, se a aplicação exigir economia de bateria.
