(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};

  function archimedean(theta, a, b) {
    return a + b * theta;
  }

  function logarithmic(theta, a, b) {
    return a * Math.exp(b * theta);
  }

  function fermat(theta, a) {
    return a * Math.sqrt(theta);
  }

  function goldenSpiral(theta, phi) {
    return Math.pow(phi, theta / Math.PI);
  }

  function roseCurve(theta, a, n) {
    return a * Math.cos(n * theta);
  }

  function drawSpiral() {
    const canvas = document.getElementById('spiralCanvas');
    if (!canvas) return;
    const graph = new globalScope.GraphCanvas('spiralCanvas', { xmin: -16, xmax: 16, ymin: -16, ymax: 16 });
    const type = document.getElementById('spiral-type').value;
    const a = Number(document.getElementById('spiral-a').value);
    const b = Number(document.getElementById('spiral-b').value);
    const turns = Number(document.getElementById('spiral-turns').value);
    const particles = Number(document.getElementById('spiral-particles').value);
    const speed = Number(document.getElementById('spiral-speed').value);
    const phi = (1 + Math.sqrt(5)) / 2;

    graph.drawGrid();

    const points = [];
    const maxTheta = Math.PI * 2 * turns;
    for (let i = 0; i <= 800; i++) {
      const theta = (i / 800) * maxTheta;
      let radius;
      switch (type) {
        case 'archimedean': radius = archimedean(theta, a, b); break;
        case 'logarithmic': radius = logarithmic(theta, a, b); break;
        case 'fermat': radius = fermat(theta, a); break;
        case 'golden': radius = goldenSpiral(theta, phi) * a; break;
        case 'rose': radius = roseCurve(theta, a, Math.round(b * 5 + 2)); break;
        default: radius = archimedean(theta, a, b);
      }
      if (Number.isFinite(radius)) {
        const x = radius * Math.cos(theta);
        const y = radius * Math.sin(theta);
        points.push({ x, y });
      }
    }

    if (points.length) {
      graph.ctx.beginPath();
      graph.ctx.lineWidth = 2.2;
      graph.ctx.strokeStyle = '#78e3ff';
      graph.ctx.moveTo(graph.toCanvas(points[0].x, points[0].y).x, graph.toCanvas(points[0].x, points[0].y).y);
      points.slice(1).forEach((p) => {
        const { x, y } = graph.toCanvas(p.x, p.y);
        graph.ctx.lineTo(x, y);
      });
      graph.ctx.stroke();
    }

    for (let i = 0; i < particles; i++) {
      const t = ((i / particles) * maxTheta) + (performance.now() * 0.0007 * speed);
      const radius = type === 'golden' ? goldenSpiral(t, phi) * a : type === 'logarithmic' ? logarithmic(t, a, b) : type === 'fermat' ? fermat(t, a) : archimedean(t, a, b);
      const x = radius * Math.cos(t);
      const y = radius * Math.sin(t);
      graph.drawPoint(x, y, i % 2 === 0 ? '#78e3ff' : '#a483ff', 2);
    }

    const readout = document.getElementById('spiral-readout');
    readout.textContent = type === 'golden' ? `r = φ^(θ/π) · a` : type === 'logarithmic' ? `r = a e^(bθ)` : type === 'fermat' ? `r = a√θ` : type === 'rose' ? `r = a cos(nθ)` : `r = a + bθ`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    ['spiral-type', 'spiral-a', 'spiral-b', 'spiral-turns', 'spiral-particles', 'spiral-speed'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', drawSpiral);
      document.getElementById(id)?.addEventListener('change', drawSpiral);
    });

    globalScope.AnimationEngine.start('spiral', () => {
      drawSpiral();
    });
    drawSpiral();
  });
})();
