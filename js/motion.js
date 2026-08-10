(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};
  const PhysicsEngine = globalScope.PhysicsEngine;

  function drawMotion() {
    const canvas = document.getElementById('motionCanvas');
    if (!canvas) return;
    const graph = new globalScope.GraphCanvas('motionCanvas', { xmin: -2, xmax: 120, ymin: -5, ymax: 55 });
    const v0 = Number(document.getElementById('motion-v0').value);
    const angle = Number(document.getElementById('motion-angle').value);
    const gravity = Number(document.getElementById('motion-g').value);
    const h0 = Number(document.getElementById('motion-h0').value);

    const metrics = PhysicsEngine.projectileMetrics(v0, angle, gravity, h0);
    graph.drawGrid();

    let lastPoint = null;
    const samples = 80;
    for (let i = 0; i <= samples; i++) {
      const t = (metrics.tFlight * i) / samples;
      const x = metrics.v0x * t;
      const y = h0 + metrics.v0y * t - 0.5 * gravity * t * t;
      if (!Number.isFinite(y)) continue;
      if (lastPoint) {
        graph.ctx.beginPath();
        graph.ctx.moveTo(graph.toCanvas(lastPoint.x, lastPoint.y).x, graph.toCanvas(lastPoint.x, lastPoint.y).y);
        graph.ctx.lineTo(graph.toCanvas(x, y).x, graph.toCanvas(x, y).y);
        graph.ctx.strokeStyle = '#78e3ff';
        graph.ctx.lineWidth = 2;
        graph.ctx.stroke();
      }
      lastPoint = { x, y };
    }

    const currentT = Math.min(0.8 * metrics.tFlight, metrics.tFlight);
    const currentX = metrics.v0x * currentT;
    const currentY = h0 + metrics.v0y * currentT - 0.5 * gravity * currentT * currentT;
    graph.drawPoint(currentX, currentY, '#ffd76a', 5);
    graph.drawVector(currentX, currentY, currentX + 8, currentY + 0, '#78e3ff', 'vx');
    graph.drawVector(currentX, currentY, currentX, currentY + 10, '#a483ff', 'vy');

    const readout = document.getElementById('motion-readout');
    readout.textContent = `Range ≈ ${metrics.range.toFixed(1)} m | Max Height ≈ ${metrics.maxHeight.toFixed(1)} m | Flight Time ≈ ${metrics.tFlight.toFixed(2)} s`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    ['motion-v0', 'motion-angle', 'motion-g', 'motion-h0'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', drawMotion);
    });

    const play = document.querySelector('[data-action="motion-play"]');
    const pause = document.querySelector('[data-action="motion-pause"]');
    const reset = document.querySelector('[data-action="motion-reset"]');

    play?.addEventListener('click', () => {
      globalScope.AnimationEngine.start('motion', () => {
        const slider = document.getElementById('motion-angle');
        const val = Number(slider.value);
        slider.value = Math.min(80, val + 0.25).toString();
        drawMotion();
      });
    });
    pause?.addEventListener('click', () => globalScope.AnimationEngine.pause('motion'));
    reset?.addEventListener('click', () => {
      document.getElementById('motion-v0').value = 42;
      document.getElementById('motion-angle').value = 54;
      document.getElementById('motion-g').value = 9.8;
      document.getElementById('motion-h0').value = 2;
      drawMotion();
    });

    drawMotion();
  });
})();
