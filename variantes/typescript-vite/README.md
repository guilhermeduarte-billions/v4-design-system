# Preset TypeScript/Vite — Weekly Command Experience

Use este preset quando a entrega precisa ser uma experiência web interativa em TypeScript.

Referência viva:

[`../../../Projetos/Sprint Growth/dinamica-toc-funil`](../../../Projetos/Sprint%20Growth/dinamica-toc-funil)

## Quando Usar

- Weekly com narrativa, abas, seções e blocos interativos.
- Dinâmicas de reunião, simuladores, sorteios ou jogos internos.
- Dashboards vivos com estado, dados em módulos TypeScript e múltiplas telas.
- Relatórios que precisam de build, componentes, animações ou lógica de front-end.

## Arquivos de Referência

- `../../template-typescript-vite/`: template copiável para novas experiências.
- `package.json`: Vite mínimo com TypeScript.
- `index.html`: experiência principal da Weekly.
- `score-billions.html`: página alternativa de score.
- `src/main.ts`: entrada da experiência completa.
- `src/score-billions-main.ts`: entrada do score isolado.
- `src/styles.css`: identidade visual da experiência.
- `src/score-billions.css`: camada específica do score.
- `src/shared/canvas.ts`: canvas ambiente reutilizável.
- `src/shared/reveal.ts`: reveal on scroll reutilizável.

## Característica Visual

Nome interno: **Weekly Command Experience**.

É uma evolução mais viva da ID Visual V4: vermelho operacional, creme como texto principal, dourado/sol para ações, grid/canvas ambiente, navegação sticky, seções largas, botões quadrados de 8px, cards de vidro contidos e componentes interativos.

## Tokens Base

```css
:root {
  --red: #d11a0e;
  --red-deep: #a8120a;
  --red-darker: #7e0b05;
  --red-darkest: #4a0603;
  --cream: #fff6e8;
  --ink: #1a0606;
  --sun: #ffc178;
  --sun-bright: #ffd29a;
  --line-on-red: rgba(255, 246, 232, 0.13);
  --line-on-red-strong: rgba(255, 246, 232, 0.28);
  --card-on-red: rgba(255, 246, 232, 0.055);
  --card-on-red-hover: rgba(255, 246, 232, 0.095);
  --ink-on-red: rgba(255, 246, 232, 0.78);
  --ink-on-red-mute: rgba(255, 246, 232, 0.52);
  --shadow: 0 28px 90px -42px rgba(0, 0, 0, 0.72);
}
```

## Estrutura Recomendada

```text
novo-projeto/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.ts
    ├── styles.css
    ├── data.ts
    └── shared/
        ├── canvas.ts
        └── reveal.ts
```

## Regra Prática

Para uma nova entrega TypeScript/Vite, comece por `template-typescript-vite/` e use a `dinamica-toc-funil` como referência viva quando precisar de algo mais rico.

Mantenha:

- `setupAmbientCanvas` para atmosfera.
- `setupReveal` para entrada das seções.
- Dados em arquivos `*-data.ts`.
- CSS global com tokens no topo.
- Páginas HTML separadas quando houver versões independentes, como relatório completo e score isolado.
- Hero com nome claro da análise ou dinâmica, e leitura principal no texto de apoio.

Não use este preset para relatório simples. Se não há interação ou estado, use o preset HTML estático.
