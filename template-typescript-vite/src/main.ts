import { setupAmbientCanvas } from "./shared/canvas";
import { setupReveal } from "./shared/reveal";

type Metric = {
  label: string;
  value: string;
  read: string;
  tone?: "default" | "sun" | "danger";
};

const metrics: Metric[] = [
  {
    label: "Base analisada",
    value: "42",
    read: "Substitua pelo tamanho da amostra.",
  },
  {
    label: "Principal gap",
    value: "18",
    read: "Use para a maior restrição identificada.",
    tone: "danger",
  },
  {
    label: "Avanço",
    value: "+12",
    read: "Mostre evolução real quando houver.",
    tone: "sun",
  },
];

function renderMetrics(): void {
  const grid = document.getElementById("metricGrid");
  if (!grid) return;

  grid.innerHTML = metrics
    .map(
      (metric) => `
        <article class="metric-card ${metric.tone ? `is-${metric.tone}` : ""}">
          <span>${metric.label}</span>
          <strong>${metric.value}</strong>
          <p>${metric.read}</p>
        </article>
      `,
    )
    .join("");
}

function renderWorkbench(): void {
  const workbench = document.getElementById("workbench");
  if (!workbench) return;

  workbench.innerHTML = `
    <div class="workbench-panel">
      <span class="panel-kicker">componente vivo</span>
      <h3>Área para interação em TypeScript.</h3>
      <p>
        Aqui entram filtros, simuladores, sorteios, abas, tabelas renderizadas
        por dados ou qualquer lógica que justifique usar Vite.
      </p>
      <button class="btn btn-sun" type="button" id="demoButton">Atualizar exemplo</button>
    </div>
  `;

  const button = document.getElementById("demoButton");
  button?.addEventListener("click", () => {
    button.textContent = "Exemplo atualizado";
  });
}

renderMetrics();
renderWorkbench();
setupReveal();
setupAmbientCanvas(document.getElementById("ambient-canvas") as HTMLCanvasElement | null, {
  drawGrid: true,
});
