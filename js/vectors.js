(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};

  function drawVectors() {
    const canvas = document.getElementById('vectorCanvas');
    if (!canvas) return;
    const graph = new globalScope.GraphCanvas('vectorCanvas', { xmin: -8, xmax: 8, ymin: -8, ymax: 8 });
    const v1x = Number(document.getElementById('vec1x').value);
    const v1y = Number(document.getElementById('vec1y').value);
    const v2x = Number(document.getElementById('vec2x').value);
    const v2y = Number(document.getElementById('vec2y').value);

    graph.drawGrid();
    graph.drawVector(0, 0, v1x, v1y, '#78e3ff', 'v₁');
    graph.drawVector(0, 0, v2x, v2y, '#a483ff', 'v₂');
    graph.drawVector(0, 0, v1x + v2x, v1y + v2y, '#ffd76a', 'v₁+v₂');
    graph.drawPoint(v1x, v1y, '#78e3ff', 4);
    graph.drawPoint(v2x, v2y, '#a483ff', 4);

    const mag1 = Math.hypot(v1x, v1y);
    const mag2 = Math.hypot(v2x, v2y);
    const dot = v1x * v2x + v1y * v2y;
    const angle = Math.acos(Math.max(-1, Math.min(1, dot / (mag1 * mag2 || 1))));
    const readout = document.getElementById('vector-readout');
    readout.textContent = `|v₁| = ${mag1.toFixed(2)}, θ₁ = ${(Math.atan2(v1y, v1x) * 180 / Math.PI).toFixed(1)}° | Dot = ${dot.toFixed(2)} | θ = ${(angle * 180 / Math.PI).toFixed(1)}°`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    ['vec1x', 'vec1y', 'vec2x', 'vec2y'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', drawVectors);
    });
    drawVectors();
  });
})();
