(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};

  const canvasId = 'derivativeCanvas';
  const readout = document.getElementById('derivative-readout');
  const analysis = document.getElementById('derivative-analysis');

  const derivativeColor = '#78e3ff';
  const originalColor = '#a483ff';
  const tangentColor = '#ffd76a';

  function derivativeExpression(expression, order = 1) {
    try {
      const parsed = math.parse(expression);
      let result = parsed;
      for (let i = 0; i < order; i++) {
        result = math.derivative(result, 'x');
      }
      return math.simplify(result).toString();
    } catch (error) {
      return 'NaN';
    }
  }

  function sampleFunction(expr, x) {
    try {
      return math.evaluate(expr, { x });
    } catch (error) {
      return NaN;
    }
  }

  function approximateDerivative(expr, x, h = 1e-4) {
    const left = sampleFunction(expr, x - h);
    const right = sampleFunction(expr, x + h);
    if (Number.isFinite(left) && Number.isFinite(right)) {
      return (right - left) / (2 * h);
    }
    return NaN;
  }

  function updateDerivativeLab() {
    const input = document.getElementById('derivative-function')?.value || 'x^2';
    const point = Number(document.getElementById('derivative-point')?.value || 1);
    const order = Number(document.getElementById('derivative-order')?.value || 1);

    const fPrime = derivativeExpression(input, order);
    const evalAt = sampleFunction(input, point);
    const slope = approximateDerivative(input, point);
    const graph = new globalScope.GraphCanvas(canvasId, { xmin: -6, xmax: 6, ymin: -8, ymax: 8 });
    graph.drawGrid();
    graph.drawCurve((x) => sampleFunction(input, x), { color: originalColor, width: 2.5 });

    const derivativeTitle = order === 1 ? "f'(x)" : order === 2 ? "f''(x)" : "f'''(x)";
    graph.drawCurve((x) => {
      const expr = derivativeExpression(input, order);
      return sampleFunction(expr, x);
    }, { color: derivativeColor, width: 2.2, dashed: true });

    const tangentLine = (x) => {
      const y0 = sampleFunction(input, point);
      return y0 + slope * (x - point);
    };
    graph.drawCurve(tangentLine, { color: tangentColor, width: 2, dashed: true });

    const pointY = sampleFunction(input, point);
    graph.drawPoint(point, pointY, '#ffd76a', 6);
    graph.drawPoint(point, 0, '#78e3ff', 4);

    const criticalText = slope >= 0 ? `Increasing: x > ${point.toFixed(1)} | Decreasing: x < ${point.toFixed(1)}` : `Increasing: x < ${point.toFixed(1)} | Decreasing: x > ${point.toFixed(1)}`;
    const derivativeValue = Number.isFinite(slope) ? slope.toFixed(3) : 'undefined';

    if (readout) {
      readout.textContent = `f(x) = ${input} | ${derivativeTitle}(${point.toFixed(2)}) ≈ ${derivativeValue}`;
    }
    if (analysis) {
      analysis.textContent = `Value at x: ${Number.isFinite(evalAt) ? evalAt.toFixed(3) : 'undefined'} | Tangent slope: ${derivativeValue} | ${criticalText}`;
    }

    globalScope.UI?.setStatus?.('Derivative Lab', `${input} at x=${point}`);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const functionInput = document.getElementById('derivative-function');
    const pointSlider = document.getElementById('derivative-point');
    const orderSelect = document.getElementById('derivative-order');

    [functionInput, pointSlider, orderSelect].forEach((element) => {
      element?.addEventListener('input', updateDerivativeLab);
      element?.addEventListener('change', updateDerivativeLab);
    });

    document.getElementById('derivative-play')?.addEventListener('click', () => {
      const animator = globalScope.AnimationEngine || { start: () => {} };
      animator.start?.();
      updateDerivativeLab();
    });

    document.getElementById('derivative-pause')?.addEventListener('click', () => {
      const animator = globalScope.AnimationEngine || { stopAll: () => {} };
      animator.stopAll?.();
    });

    document.getElementById('derivative-reset')?.addEventListener('click', () => {
      document.getElementById('derivative-point').value = '1';
      document.getElementById('derivative-function').value = 'x^2';
      document.getElementById('derivative-order').value = '1';
      updateDerivativeLab();
    });

    updateDerivativeLab();
  });

  globalScope.DerivativeLab = { updateDerivativeLab, derivativeExpression, approximateDerivative };
})();
