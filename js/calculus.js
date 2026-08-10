(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};
  const MathEngine = globalScope.MathEngine;

  function getSelectedFunction() {
    const value = document.getElementById('calc-function').value;
    return value;
  }

  function fnFromExpression(expr) {
    return (x) => {
      try {
        return MathEngine.evaluateExpression(expr, x, 'x');
      } catch (err) {
        return NaN;
      }
    };
  }

  function calculateDerivative(expr, x) {
    const h = 1e-5;
    return (fnFromExpression(expr)(x + h) - fnFromExpression(expr)(x - h)) / (2 * h);
  }

  function drawCalculus() {
    const canvas = document.getElementById('calculusCanvas');
    if (!canvas) return;
    const graph = new globalScope.GraphCanvas('calculusCanvas', { xmin: -8, xmax: 8, ymin: -8, ymax: 8 });
    const expr = getSelectedFunction();
    const x0 = Number(document.getElementById('calc-x').value);
    const a = Number(document.getElementById('calc-a').value);
    const b = Number(document.getElementById('calc-b').value);
    const n = Number(document.getElementById('calc-n').value);
    const method = document.getElementById('calc-riemann').value;
    const f = fnFromExpression(expr);

    graph.drawGrid();
    graph.drawCurve((x) => f(x), { color: '#a483ff', width: 2.5 });

    const y0 = f(x0);
    const slope = calculateDerivative(expr, x0);
    const tangentLine = (x) => y0 + slope * (x - x0);
    graph.drawCurve((x) => tangentLine(x), { color: '#78e3ff', width: 1.7 });

    const secantX = x0 + 0.6;
    const secantY = f(secantX);
    graph.drawVector(x0, y0, secantX, secantY, '#ffd76a', 'secant');
    graph.drawPoint(x0, y0, '#78e3ff', 5);
    graph.drawPoint(secantX, secantY, '#ffd76a', 4);
    graph.drawText(`f(${x0.toFixed(2)}) = ${y0.toFixed(2)}`, x0 + 0.3, y0 + 0.5, '#d8ebff', 12);
    graph.drawText(`m = ${slope.toFixed(2)}`, x0 + 0.4, y0 - 1.0, '#78e3ff', 12);

    graph.drawFilledArea(a, b, f, 'rgba(120, 227, 255, 0.12)');
    const dxRect = (b - a) / n;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      let xi = a + i * dxRect;
      if (method === 'midpoint') xi = a + (i + 0.5) * dxRect;
      if (method === 'right') xi = a + (i + 1) * dxRect;
      const height = f(xi);
      const rectX = a + i * dxRect;
      const rectY = Math.max(0, height);
      const rect = { x: rectX, y: 0, w: dxRect, h: rectY };
      const left = graph.toCanvas(rect.x, 0);
      const rightP = graph.toCanvas(rect.x + rect.w, rectY);
      graph.ctx.fillStyle = 'rgba(120, 227, 255, 0.15)';
      graph.ctx.fillRect(left.x, left.y, rightP.x - left.x, rightP.y - left.y);
      sum += Math.abs(height) * dxRect;
    }

    const exactIntegral = MathEngine.numericIntegral(f, a, b, 2000);
    const eqLabel = document.getElementById('calc-readout');
    eqLabel.textContent = `f(x) = ${expr} | f'(${x0.toFixed(2)}) = ${slope.toFixed(2)} | Approx = ${sum.toFixed(2)} | Exact ≈ ${Number(exactIntegral).toFixed(2)}`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    ['calc-function', 'calc-x', 'calc-a', 'calc-b', 'calc-n', 'calc-riemann'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', drawCalculus);
      document.getElementById(id)?.addEventListener('change', drawCalculus);
    });

    const play = document.querySelector('[data-action="calc-play"]');
    const pause = document.querySelector('[data-action="calc-pause"]');
    const reset = document.querySelector('[data-action="calc-reset"]');

    play?.addEventListener('click', () => {
      globalScope.AnimationEngine.start('calc', () => {
        const slider = document.getElementById('calc-x');
        const val = Number(slider.value);
        const next = Math.min(4, val + 0.02);
        slider.value = next.toFixed(2);
        drawCalculus();
      });
    });
    pause?.addEventListener('click', () => globalScope.AnimationEngine.pause('calc'));
    reset?.addEventListener('click', () => {
      document.getElementById('calc-x').value = 0.8;
      document.getElementById('calc-a').value = -2;
      document.getElementById('calc-b').value = 2;
      document.getElementById('calc-n').value = 10;
      drawCalculus();
    });

    drawCalculus();
  });
})();
