(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};
  const PhysicsEngine = globalScope.PhysicsEngine;

  function drawForces() {
    const canvas = document.getElementById('forcesCanvas');
    if (!canvas) return;
    const graph = new globalScope.GraphCanvas('forcesCanvas', { xmin: -2, xmax: 28, ymin: -2, ymax: 18 });
    const mass = Number(document.getElementById('force-mass').value);
    const force = Number(document.getElementById('force-f').value);
    const friction = Number(document.getElementById('force-friction').value);
    const acceleration = PhysicsEngine.forceAcceleration(mass, force - friction);

    graph.drawGrid();
    const blockX = 6;
    const blockY = 4;
    graph.drawVector(blockX, blockY, blockX + 8, blockY, '#78e3ff', 'F applied');
    graph.drawVector(blockX, blockY, blockX + (force - friction) / 20, blockY, '#ffd76a', 'net F');
    graph.drawVector(blockX, blockY, blockX + 2, blockY - 2, '#a483ff', 'friction');
    graph.drawText(`a = ${acceleration.toFixed(2)} m/s²`, 8, 10, '#d8ebff', 14);
    const readout = document.getElementById('force-readout');
    readout.textContent = `F = ma, a = ${acceleration.toFixed(2)} m/s²`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    ['force-mass', 'force-f', 'force-friction'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', drawForces);
    });
    drawForces();
  });
})();
