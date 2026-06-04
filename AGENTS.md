# ID Visual V4 — Instruções para Agentes

Esta pasta centraliza a identidade visual reutilizável da V4/Colli & Co no Brain.

## Regra de Escolha

- Se o pedido for **relatório HTML**, **arquivo HTML único**, **report executivo**, **auditoria**, **diagnóstico**, **tabela**, **cards** ou algo que possa funcionar sem build, use:
  - `variantes/html-estatico/README.md`
  - `tokens-relatorios-v4.css`
  - `template-relatorio-v4.html`

- Se o pedido for **TypeScript**, **Vite**, **app interativo**, **weekly**, **dinâmica**, **simulador**, **sorteio**, **dashboard vivo** ou algo que precise de componentes/estado/build, use:
  - `variantes/typescript-vite/README.md`
  - `template-typescript-vite/`
  - referência viva: `../Projetos/Sprint Growth/dinamica-toc-funil/`

## Diretrizes

- Responder e escrever textos em português brasileiro.
- Preservar a marca V4 sem alterar cor, proporção ou efeitos dos assets oficiais.
- Não misturar os presets sem motivo: HTML estático para documentos; TypeScript/Vite para experiências.
- Nomear análises pelo recorte real, fonte, cliente, área ou período. Evitar transformar todo hero em uma frase conclusiva genérica.
- Quando criar um novo projeto, registrar no README do projeto qual preset foi usado.
- Se extrair uma melhoria visual reutilizável de um projeto, documentar primeiro no preset correspondente antes de replicar.
