(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};
  const PhysicsEngine = globalScope.PhysicsEngine;

  function drawEnergy() {
    const canvas = document.getElementById('energyCanvas');
    if (!canvas) return;
    const graph = new globalScope.GraphCanvas('energyCanvas', { xmin: -2, xmax: 12, ymin: -2, ymax: 40 });
    const mass = Number(document.getElementById('energy-mass').value);
    const height = Number(document.getElementById('energy-height').value);
    const velocity = Number(document.getElementById('energy-velocity').value);
    const g = 9.8;

    graph.drawGrid();
    const pe = PhysicsEngine.potentialEnergy(mass, height, g);
    const ke = PhysicsEngine.kineticEnergy(mass, velocity);
    const total = pe + ke;

    const rampStart = graph.toCanvas(1.5, 0);
    const rampEnd = graph.toCanvas(9.5, 1);
    graph.ctx.strokeStyle = '#78e3ff';
    graph.ctx.lineWidth = 3;
    graph.ctx.beginPath();
    graph.ctx.moveTo(rampStart.x, rampStart.y);
    graph.ctx.lineTo(rampEnd.x, rampEnd.y);
    graph.ctx.stroke();

    const blockX = 2 + (height / 50) * 7;
    const blockY = 0.5 + (height / 50) * 2;
    graph.drawPoint(blockX, blockY, '#ffd76a', 6);

    graph.drawText(`KE = ${ke.toFixed(1)} J`, 5, 28, '#78e3ff', 14);
    graph.drawText(`PE = ${pe.toFixed(1)} J`, 5, 24, '#a483ff', 14);
    graph.drawText(`E_total = ${total.toFixed(1)} J`, 5, 20, '#84ffbd', 14);

    const readout = document.getElementById('energy-readout');
    readout.textContent = `KE = ${ke.toFixed(1)} J | PE = ${pe.toFixed(1)} J | Total = ${total.toFixed(1)} J`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    ['energy-mass', 'energy-height', 'energy-velocity'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', drawEnergy);
    });
    drawEnergy();
  });
})();
