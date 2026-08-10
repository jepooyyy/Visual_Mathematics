(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};

  function drawOptics() {
    const canvas = document.getElementById('opticsCanvas');
    if (!canvas) return;
    const graph = new globalScope.GraphCanvas('opticsCanvas', { xmin: -10, xmax: 10, ymin: -8, ymax: 8 });
    const angle = Number(document.getElementById('optics-angle').value) * Math.PI / 180;
    const n = Number(document.getElementById('optics-n').value);
    const refracted = Math.asin(Math.sin(angle) / n);

    graph.drawGrid();
    graph.drawVector(-6, 0, 6, 0, '#78e3ff', 'interface');
    graph.drawVector(-2, -2, 3, 2, '#ffd76a', 'incident');
    graph.drawVector(0, 0, 3 * Math.cos(refracted), 3 * Math.sin(refracted), '#a483ff', 'refracted');
    graph.drawText(`θ₁ = ${(angle * 180 / Math.PI).toFixed(0)}°`, -2, 1, '#d8ebff', 12);
    graph.drawText(`θ₂ = ${(refracted * 180 / Math.PI).toFixed(0)}°`, 2, 3, '#d8ebff', 12);
    const readout = document.getElementById('optics-readout');
    readout.textContent = `n₁ sin θ₁ = n₂ sin θ₂ | θ₂ ≈ ${(refracted * 180 / Math.PI).toFixed(1)}°`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    ['optics-angle', 'optics-n'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', drawOptics);
    });
    drawOptics();
  });
})();
