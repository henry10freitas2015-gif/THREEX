# Física — integração

Three.js não é um motor de física. Ele desenha a cena e fornece transformações, mas não resolve colisões, gravidade, juntas ou dinâmica de corpos rígidos por conta própria.

Para simulação física, integre uma biblioteca específica, por exemplo Rapier ou cannon-es, respeitando a compatibilidade e licença da versão escolhida. Mantenha a simulação física separada do renderizador e sincronize as transformações dos objetos. Para protótipos simples, colisões aproximadas podem ser calculadas manualmente, mas não devem ser confundidas com física completa.
