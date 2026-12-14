# THREEX

Biblioteca de exemplos e ferramentas para desenvolvimento 3D no navegador com Three.js.

## Início rápido
1. Instale Node.js ou use Python.
2. No diretório `THREEX`, execute `npx serve .` ou `python -m http.server 8000`.
3. Abra `http://localhost:8000/examples/basic-scene/`.

Os exemplos importam Three.js por CDN usando import maps. É necessária conexão com a internet na primeira carga.

## Exemplos
- `basic-scene`: cena inicial, câmera, luz e cubo.
- `objects-3d`: conjunto de geometrias.
- `materials`: materiais padrão e propriedades.
- `animations`: animação com relógio e `setAnimationLoop`.
- `environments`: chão, céu e iluminação de ambiente.
- `characters`: personagem procedural simples com hierarquia de partes.

## Módulos
Os módulos em `scripts/` são utilitários independentes. Consulte `references/` e os PDFs em `docs/`.

## Observação
Os arquivos PDF são guias de consulta. Os exemplos usam recursos gerados em código e não dependem de modelos externos.
