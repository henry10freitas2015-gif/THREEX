---
name: THREEX
description: Skill de desenvolvimento 3D com Three.js para criar cenas, objetos, materiais, iluminação, câmeras, animações, personagens e ambientes interativos no navegador.
---

# THREEX — Desenvolvimento 3D com Three.js

## Objetivo
THREEX é uma skill prática para projetar, implementar, testar e otimizar experiências 3D no navegador usando JavaScript e Three.js. Ela trabalha com cenas WebGL, geometria, materiais, texturas, iluminação, câmeras, carregamento de modelos, esqueletos e animação.

## Regras de trabalho
1. Antes de criar código, identifique o objetivo visual, a plataforma e o nível de desempenho esperado.
2. Use módulos ES (`import`/`export`) e separe cena, câmera, renderizador, conteúdo e interação.
3. Prefira geometrias e materiais nativos do Three.js quando forem suficientes.
4. Carregue modelos e texturas com tratamento de erro e indique claramente os formatos suportados.
5. Não crie loops de animação duplicados. Use `renderer.setAnimationLoop`.
6. Ajuste o tamanho do renderizador ao contêiner e limite o pixel ratio em dispositivos móveis.
7. Libere geometrias, materiais, texturas e renderizadores ao encerrar uma cena.
8. Em projetos móveis, prefira luzes simples, sombras seletivas e geometrias econômicas.
9. Não afirme que um arquivo foi testado em um dispositivo quando isso não ocorreu.
10. Ao entregar um projeto, forneça a árvore, o conteúdo integral dos arquivos e instruções para executar.

## Fluxo recomendado
1. Definir o resultado 3D e os requisitos.
2. Escolher câmera, escala, iluminação e geometria.
3. Criar a cena e o renderizador.
4. Adicionar objetos e materiais.
5. Implementar controles e animações.
6. Adicionar carregamento de recursos, se necessário.
7. Testar em tela pequena e grande.
8. Otimizar e documentar.

## Estrutura
- `scripts/`: módulos reutilizáveis de cena, câmera, geometria, materiais, luz, textura, animação, esqueleto, carregamento e exportação.
- `examples/`: demonstrações executáveis.
- `references/`: referência técnica por assunto.
- `docs/`: manuais PDF em português.
- `assets/`: espaço para modelos, texturas e ambientes.

## Requisitos
- Navegador moderno com suporte a WebGL 2.
- Servidor HTTP local para servir os módulos (não abra os exemplos diretamente por `file://`).
- Conexão com a internet para importar Three.js e addons do CDN configurado nos exemplos.

## Como executar
Na pasta `THREEX`, inicie um servidor estático. Com Node.js instalado:
```bash
npx serve .
```
Ou com Python:
```bash
python -m http.server 8000
```
Abra `http://localhost:8000/examples/basic-scene/`.

## Convenções
- Distâncias em unidades arbitrárias do mundo 3D.
- Ângulos em radianos nas APIs do Three.js.
- Nomes de variáveis em inglês e documentação em português.
- Cada exemplo possui `index.html` e `main.js`.
- Os módulos em `scripts/` não criam interfaces por conta própria; exportam funções e classes.

## Compatibilidade e limites
Three.js é uma biblioteca de renderização 3D, não um editor completo nem um motor de física geral. Física realista exige integração com uma biblioteca própria. A execução e o desempenho dependem do navegador, GPU, memória e complexidade da cena.
