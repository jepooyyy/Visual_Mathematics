(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};

  function getPolarEquation() {
    return document.getElementById('polar-equation').value;
  }

  function buildPolarEvaluator(expression) {
    const cleanExpression = expression
      .replace(/\^/g, '^')
      .replace(/sin\s*\(/gi, 'sin(')
      .replace(/cos\s*\(/gi, 'cos(')
      .replace(/theta/gi, 't')
      .replace(/th/gi, 't');

    return (theta) => {
      try {
        const expr = cleanExpression.replace(/t/g, `(${theta})`);
        const fn = new Function('t', `return ${expr};`);
        const value = fn(theta);
        return Number.isFinite(value) ? value : NaN;
      } catch (err) {
        return NaN;
      }
    };
  }

  function drawPolar() {
    const canvas = document.getElementById('polarCanvas');
    if (!canvas) return;
    const graph = new globalScope.GraphCanvas('polarCanvas', { xmin: -6, xmax: 6, ymin: -6, ymax: 6 });
    const expression = getPolarEquation();
    const evaluator = buildPolarEvaluator(expression);
    graph.drawGrid();
    graph.drawPolarCurve((theta) => evaluator(theta), { color: '#a483ff', width: 2.4 });
    const label = document.getElementById('polar-readout');
    label.textContent = `r = ${expression}`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const element = document.getElementById('polar-equation');
    element?.addEventListener('change', drawPolar);
    document.getElementById('polar-step')?.addEventListener('input', drawPolar);
    document.querySelector('[data-action="polar-play"]')?.addEventListener('click', () => {
      globalScope.AnimationEngine.start('polar', () => {
        const select = document.getElementById('polar-equation');
        const current = select.value;
        const step = Number(document.getElementById('polar-step').value);
        const nextIndex = (['theta', '1+sin(theta)', '1+cos(theta)', '2+2*cos(theta)', 'sin(5*theta)', 'cos(4*theta)'].indexOf(current) + 1) % 6;
        select.value = ['theta', '1+sin(theta)', '1+cos(theta)', '2+2*cos(theta)', 'sin(5*theta)', 'cos(4*theta)'][nextIndex];
        document.getElementById('polar-step').value = Math.min(0.2, step + 0.01).toFixed(2);
        drawPolar();
      });
    });
    document.querySelector('[data-action="polar-pause"]')?.addEventListener('click', () => globalScope.AnimationEngine.pause('polar'));
    drawPolar();
  });
})();
