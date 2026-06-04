# ID Visual V4 para Relatórios e Experiências

Esta pasta é a biblioteca de identidade visual da V4/Colli & Co dentro do Brain.

Ela existe para resolver uma escolha recorrente:

- **Relatório HTML estático:** use o preset `html-estatico`.
- **Experiência TypeScript/Vite interativa:** use o preset `typescript-vite`.

## Como Escolher

| Necessidade | Use | Quando aplicar |
|---|---|---|
| Relatório executivo simples, arquivo único, fácil de publicar ou abrir | [`variantes/html-estatico`](./variantes/html-estatico/README.md) | Auditorias, reports, diagnósticos, documentos com tabelas e cards |
| Página rica com interação, sorteio, simulador, componentes em TS ou múltiplas rotas | [`variantes/typescript-vite`](./variantes/typescript-vite/README.md) | Weeklies, dinâmicas, dashboards vivos, apresentações web |

## Preset Atual — HTML Estático

O preset histórico desta pasta é o **Red Command Center**, documentado abaixo. Ele nasceu no relatório de progresso NPS Billions e segue sendo a base para novos relatórios executivos em HTML puro.

Referência viva:

[Auditoria de Progresso NPS Billions](https://report-nps-billions.vercel.app/report-nps-billions-progresso-2026-05-19)

Fonte oficial da marca:

[Brandbook V4 Company · Logo](https://brand.v4company.com/identidade-visual/logo)

## Conceito

Nome interno: **Red Command Center**.

A estética combina intensidade operacional com leitura executiva. O relatório deve parecer uma sala de comando da V4: fundo vermelho profundo, cards em glass, tipografia comprimida e hierarquia forte para evidenciar diagnóstico, urgência e próximos passos.

O objetivo não é parecer um dashboard genérico. É parecer um documento de decisão: direto, quente, denso o suficiente para gestão e visualmente marcante.

## Princípios

- **Impacto antes de decoração:** o hero precisa declarar a conclusão principal, não apenas o tema do relatório.
- **Vermelho como atmosfera:** o fundo é profundo e gradiente; não usar vermelho chapado puro como bloco único.
- **Glass com tensão:** cards translúcidos, borda clara e sombra pesada criam profundidade sem perder leitura.
- **Ouro como rótulo:** labels, eyebrows e links principais usam dourado para guiar o olho.
- **Amarelo só para destaque extremo:** usar em números-chave ou alertas de máxima atenção.
- **Vermelho perigo para risco real:** usar `#FF8A80` para pendências, gaps, quedas e flags abaixo da expectativa.
- **Tipografia comprimida nos títulos:** títulos grandes, condensados e com tracking negativo dão personalidade e densidade.
- **Dados em blocos clicáveis:** quando houver listas grandes, usar `details/summary` para não esmagar a leitura.
- **Mobile primeiro no colapso:** grids viram coluna única, tabelas mantêm scroll horizontal.

## Tokens

### Tipografia

- Família: `IBM Plex Sans`
- Fonte via Google Fonts: `IBM Plex Sans:wdth,wght@75..100,500;75..100,700`
- Títulos: peso `700`, largura comprimida com `font-stretch: 75%`
- Corpo: peso `500`
- Labels: caixa alta, tracking alto, peso `700`

Escala recomendada:

- Hero: `clamp(36px, 7vw, 76px)`
- Título de seção: `clamp(30px, 5vw, 54px)`
- Título de card: `28px` a `30px`
- Corpo: `14px`
- Subtexto: `13px`
- Label: `12px`

### Cores

```css
:root {
  --bg-base: #FF2A1A;
  --bg-depth: #3B0000;
  --bg-deep-red: #A10F14;
  --text-primary: #FFFFFF;
  --text-muted: rgba(255,255,255,0.72);
  --accent-gold: #FFD48A;
  --accent-yellow: #FFF200;
  --surface-glass: rgba(255,255,255,0.12);
  --surface-glass-soft: rgba(255,255,255,0.08);
  --surface-glass-strong: rgba(255,255,255,0.18);
  --line: rgba(255,255,255,0.14);
  --safe: #63D471;
  --care: #FFD166;
  --danger: #FF8A80;
  --shadow: 0 18px 50px rgba(18,0,0,0.28);
  --blur: 18px;
  --radius-card: 28px;
  --radius-table: 18px;
  --radius-pill: 999px;
}
```

## Layout Base

Estrutura recomendada:

1. Header fixo/sticky com marca e âncoras.
2. Hero em duas colunas com conclusão executiva e veredito numérico.
3. Cards métricos de leitura rápida.
4. Callout executivo com diagnóstico.
5. Blocos operacionais ou fontes, quando houver tutorial ou link externo.
6. Tabelas para de-para, evolução e leitura consolidada.
7. Seções por coordenação, área ou responsável.
8. Listas expansíveis para pendências, projetos ou evidências.
9. Método e fontes no final.

## Componentes

### Header

Use `position: sticky`, fundo vermelho escuro translúcido e blur. As âncoras devem ser pills pequenas, uppercase e com borda clara.

No canto superior esquerdo, use a logo oficial completa branca da V4 diretamente no header escuro. Não use texto digitado simulando a marca.

```html
<div class="brand">
  <span class="brand-mark">
    <img src="./assets/v4-company-logo-branca-oficial.svg" alt="V4 Company">
  </span>
  Nome do relatório
</div>
```

Assets oficiais salvos nesta pasta:

- [v4-company-logo-branca-oficial.svg](./assets/v4-company-logo-branca-oficial.svg): logotipo completo branco extraído do header oficial do Brandbook.
- [v4-company-logo-oficial.webp](./assets/v4-company-logo-oficial.webp): logotipo completo V4 Company.
- [v4-simbolo-oficial.webp](./assets/v4-simbolo-oficial.webp): símbolo V4.
- [v4-simbolo-company-oficial.webp](./assets/v4-simbolo-company-oficial.webp): símbolo V4 + Company.

Observação de aplicação: nesta identidade, a aplicação padrão é a logo branca oficial no header escuro. A versão vermelha deve ser usada apenas sobre plano claro com contraste suficiente. Em qualquer cenário, mantenha a logo sem distorção, sem efeitos e sem alteração de cor.

### Hero

O hero precisa ter uma frase de decisão. Exemplo:

```html
<section class="hero" id="geral">
  <div class="hero-card">
    <div class="eyebrow">Comparativo 13/05/2026 -> 19/05/2026</div>
    <h1>O avanço existiu, mas ainda é pequeno para o tamanho da base.</h1>
    <p>Resumo executivo com a leitura central do relatório.</p>
  </div>
  <aside class="verdict glass">
    <div>
      <div class="eyebrow">Veredito executivo</div>
      <strong>+8</strong>
      <span>Explicação curta do número principal.</span>
    </div>
    <div class="pill">Aderência atual: 15,2%</div>
  </aside>
</section>
```

### Cards Métricos

Cards de métrica devem ter label dourado, número grande e leitura curta. O usuário precisa entender o placar em menos de 10 segundos.

### Callout

Use para a mensagem que precisa virar ação. Ele pode ter borda e fundo puxando para `danger`, mas sem perder sofisticação.

### Tabelas

Tabelas devem ser densas, mas com respiro:

- Cabeçalho dourado e uppercase.
- Fundo escuro translúcido.
- Bordas horizontais com `--line`.
- Em mobile, permitir scroll horizontal.

### Details / Toggle Lists

Use `details` para listas de projetos por coordenação, gaps por dimensão, evidências por conta ou pendências por responsável.

Formato ideal:

```html
<details open>
  <summary>Ariel · 22 sem resposta · 8 nunca responderam</summary>
  <div class="list">
    <div class="item">
      <span>Nome do projeto</span>
      <span class="tag bad">Nunca</span>
    </div>
  </div>
</details>
```

## Linguagem

O texto deve ser executivo, específico e ancorado no objeto da análise.

A primeira dobra pode trazer uma leitura forte, mas o título não precisa fingir uma conclusão dramática quando o entregável é, antes de tudo, uma análise. Prefira nomear claramente o recorte, a fonte e o tipo de leitura. A conclusão aparece no subtítulo, callout, cards e seções.

Prefira:

- “Análise de Healthscore — Billions.”
- “Auditoria de Progresso NPS — Maio/2026.”
- “Leitura operacional da Weekly — Coordenações.”
- “Diagnóstico de pendências Ekyte por dupla.”
- “Score operacional e risco de receita por coordenação.”

Evite:

- “Dashboard de acompanhamento.”
- “Visão geral dos dados.”
- “Relatório mensal.”
- “Análise detalhada.”
- Títulos genéricos que não dizem qual base, período ou recorte está sendo analisado.

Exemplos bons de apoio, quando houver leitura clara:

- “O esforço ainda não virou rotina.”
- “Onde a cobrança ainda precisa acontecer.”
- “O placar mudou pouco.”
- “Quem efetivamente avançou.”
- “O risco está concentrado em poucos blocos.”

## Regras de Uso

- Não usar roxo como cor principal.
- Não usar fundo branco dominante para relatórios executivos.
- Não usar fontes genéricas como Arial, Roboto ou Inter.
- Não centralizar tudo; usar assimetria controlada.
- Não esconder a conclusão no final.
- Não criar listas enormes abertas por padrão quando a leitura executiva for mais importante.
- Não usar `danger` para tudo; se tudo é urgente, nada é urgente.

## Arquivos Nesta Pasta

- [tokens-relatorios-v4.css](./tokens-relatorios-v4.css): tokens e classes base reutilizáveis.
- [template-relatorio-v4.html](./template-relatorio-v4.html): template HTML inicial para novos relatórios.
- [template-typescript-vite](./template-typescript-vite/): template inicial para experiências TypeScript/Vite.
- [variantes/html-estatico](./variantes/html-estatico/README.md): instruções de uso do preset HTML.
- [variantes/typescript-vite](./variantes/typescript-vite/README.md): instruções de uso do preset TypeScript/Vite inspirado na Weekly TOC.
- [AGENTS.md](./AGENTS.md): regra operacional para agentes escolherem o preset correto.
