type AmbientCanvasOptions = {
  drawGrid?: boolean;
};

export function setupAmbientCanvas(
  canvas: HTMLCanvasElement | null,
  options: AmbientCanvasOptions = {},
): void {
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx) return;

  const particles = Array.from({ length: 42 }, () => ({
    x: Math.random(),
    y: Math.random(),
    speed: 0.001 + Math.random() * 0.0018,
    size: 1 + Math.random() * 2.8,
    alpha: 0.08 + Math.random() * 0.18,
  }));

  const resize = () => {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  };

  const draw = () => {
    const { innerWidth: w, innerHeight: h } = window;
    ctx.clearRect(0, 0, w, h);

    particles.forEach((p) => {
      p.y += p.speed;
      if (p.y > 1.05) {
        p.y = -0.05;
        p.x = Math.random();
      }
      ctx.beginPath();
      ctx.fillStyle = `rgba(255, 193, 120, ${p.alpha})`;
      ctx.arc(p.x * w, p.y * h, p.size, 0, Math.PI * 2);
      ctx.fill();
    });

    if (options.drawGrid) {
      ctx.strokeStyle = "rgba(255, 246, 232, 0.045)";
      ctx.lineWidth = 1;
      for (let x = -w; x < w * 2; x += 120) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + w * 0.35, h);
        ctx.stroke();
      }
    }

    window.requestAnimationFrame(draw);
  };

  resize();
  draw();
  window.addEventListener("resize", resize);
}
