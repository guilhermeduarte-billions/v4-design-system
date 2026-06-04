# Preset HTML Estático — Red Command Center

Use este preset quando o objetivo for criar um relatório executivo em HTML puro, com baixa dependência técnica e publicação simples.

## Quando Usar

- Auditorias e diagnósticos executivos.
- Relatórios de progresso, NPS, healthscore, pendências ou qualidade.
- Entregáveis com cards, tabelas, callouts e listas expansíveis.
- Arquivos que precisam abrir direto no navegador ou ir para deploy estático simples.

## Arquivos Base

- [`../../README.md`](../../README.md): guia visual completo e princípios.
- [`../../tokens-relatorios-v4.css`](../../tokens-relatorios-v4.css): tokens e classes base.
- [`../../template-relatorio-v4.html`](../../template-relatorio-v4.html): ponto de partida para novos relatórios.
- [`../../assets`](../../assets): logos e símbolos oficiais.

## Característica Visual

Nome interno: **Red Command Center**.

Visual mais executivo e documental: fundo vermelho profundo, glass cards, labels dourados, tabelas densas e conclusão forte logo no início.

## Regra Prática

Comece pelo `template-relatorio-v4.html`, conecte o `tokens-relatorios-v4.css` e só crie CSS específico quando o relatório exigir um componente que não exista no template.

No hero, nomeie a análise pelo recorte real: tema, área, cliente, período e fonte. Use a conclusão principal no parágrafo de apoio, no callout ou nos cards.

Use este preset como documento de decisão, não como landing page.
