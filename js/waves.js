(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};
  const PhysicsEngine = globalScope.PhysicsEngine;

  function drawWaves() {
    const canvas = document.getElementById('waveCanvas');
    if (!canvas) return;
    const graph = new globalScope.GraphCanvas('waveCanvas', { xmin: -12, xmax: 12, ymin: -4, ymax: 4 });
    const amplitude = Number(document.getElementById('wave-amplitude').value);
    const wavelength = Number(document.getElementById('wave-wavelength').value);
    const frequency = Number(document.getElementById('wave-frequency').value);
    const t = performance.now() * 0.001;

    graph.drawGrid();
    graph.drawCurve((x) => amplitude * Math.sin((2 * Math.PI / wavelength) * x - 2 * Math.PI * frequency * t), { color: '#78e3ff', width: 2.5 });
    graph.drawCurve((x) => amplitude * Math.cos((2 * Math.PI / wavelength) * x - 2 * Math.PI * frequency * t), { color: '#a483ff', width: 1.8 });

    const speed = PhysicsEngine.waveVelocity(frequency, wavelength);
    const readout = document.getElementById('wave-readout');
    readout.textContent = `v = f λ = ${speed.toFixed(2)} m/s`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    ['wave-amplitude', 'wave-wavelength', 'wave-frequency'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', drawWaves);
    });

    document.querySelector('[data-action="wave-play"]')?.addEventListener('click', () => {
      globalScope.AnimationEngine.start('wave', () => drawWaves());
    });
    document.querySelector('[data-action="wave-pause"]')?.addEventListener('click', () => globalScope.AnimationEngine.pause('wave'));

    drawWaves();
  });
})();
