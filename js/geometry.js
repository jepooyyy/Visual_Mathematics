(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};

  function drawGeometry() {
    const canvas = document.getElementById('geometryCanvas');
    if (!canvas) return;
    const graph = new globalScope.GraphCanvas('geometryCanvas', { xmin: -8, xmax: 8, ymin: -6, ymax: 6 });
    const x1 = Number(document.getElementById('geo-p1x').value);
    const y1 = Number(document.getElementById('geo-p1y').value);
    const x2 = Number(document.getElementById('geo-p2x').value);
    const y2 = Number(document.getElementById('geo-p2y').value);

    graph.drawGrid();
    graph.drawPoint(x1, y1, '#78e3ff', 5);
    graph.drawPoint(x2, y2, '#a483ff', 5);
    graph.drawVector(x1, y1, x2, y2, '#ffd76a', 'segment');

    const dx = x2 - x1;
    const dy = y2 - y1;
    const distance = Math.hypot(dx, dy);
    const midpointX = (x1 + x2) / 2;
    const midpointY = (y1 + y2) / 2;
    const slope = dx === 0 ? Infinity : dy / dx;

    graph.drawPoint(midpointX, midpointY, '#84ffbd', 5);
    graph.drawText(`A(${x1.toFixed(2)}, ${y1.toFixed(2)})`, x1 + 0.3, y1 + 0.7, '#d8ebff', 12);
    graph.drawText(`B(${x2.toFixed(2)}, ${y2.toFixed(2)})`, x2 + 0.3, y2 + 0.7, '#d8ebff', 12);
    graph.drawText(`d = ${distance.toFixed(2)}`, midpointX + 0.3, midpointY + 0.8, '#84ffbd', 12);
    graph.drawText(`m = ${Number.isFinite(slope) ? slope.toFixed(2) : '∞'}`, midpointX + 0.3, midpointY - 0.7, '#ffd76a', 12);

    const eqReadout = document.getElementById('geo-readout');
    eqReadout.textContent = `Distance = ${distance.toFixed(2)} | Midpoint = (${midpointX.toFixed(2)}, ${midpointY.toFixed(2)}) | Slope = ${Number.isFinite(slope) ? slope.toFixed(2) : '∞'}`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    ['geo-p1x', 'geo-p1y', 'geo-p2x', 'geo-p2y'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', drawGeometry);
    });
    drawGeometry();
  });
})();
