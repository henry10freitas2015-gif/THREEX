# Otimização

1. Limite `renderer.setPixelRatio(Math.min(devicePixelRatio, 2))`.
2. Reutilize geometrias e materiais.
3. Reduza polígonos e resolução de texturas.
4. Use instancing para muitos objetos iguais.
5. Evite sombras e pós-processamento desnecessários.
6. Use `frustumCulled` padrão e organize objetos por relevância.
7. Faça profiling em dispositivos reais.

O número de draw calls, resolução do canvas, transparência, luzes e shaders afetam o desempenho. Não existe um limite universal: meça a cena-alvo.
