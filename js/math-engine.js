(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};

  const normalizeExpression = (expression) => {
    if (!expression || typeof expression !== 'string') {
      throw new Error('Expression is empty.');
    }

    let normalized = expression.trim();
    normalized = normalized.replace(/−/g, '-').replace(/−/g, '-');
    normalized = normalized.replace(/\u2212/g, '-');
    normalized = normalized.replace(/\^/g, '^');
    normalized = normalized.replace(/\s+/g, '');
    normalized = normalized.replace(/\*/g, '*');
    normalized = normalized.replace(/\bpi\b/gi, 'pi');
    normalized = normalized.replace(/\be\b/gi, 'e');
    normalized = normalized.replace(/ln\(/gi, 'log(');
    normalized = normalized.replace(/sin\(/gi, 'sin(');
    normalized = normalized.replace(/cos\(/gi, 'cos(');
    normalized = normalized.replace(/tan\(/gi, 'tan(');
    normalized = normalized.replace(/sec\(/gi, '1/cos(');
    normalized = normalized.replace(/csc\(/gi, '1/sin(');
    normalized = normalized.replace(/cot\(/gi, '1/tan(');
    normalized = normalized.replace(/asin\(/gi, 'asin(');
    normalized = normalized.replace(/acos\(/gi, 'acos(');
    normalized = normalized.replace(/atan\(/gi, 'atan(');
    normalized = normalized.replace(/sqrt\(/gi, 'sqrt(');
    normalized = normalized.replace(/\btheta\b/gi, 'theta');
    normalized = normalized.replace(/\bth\b/gi, 'theta');
    normalized = normalized.replace(/\bπ\b/gi, 'pi');
    normalized = normalized.replace(/\bϴ\b/gi, 'theta');
    normalized = normalized.replace(/\babs\(/gi, 'abs(');
    normalized = normalized.replace(/²/g, '^2');
    normalized = normalized.replace(/³/g, '^3');
    normalized = normalized.replace(/⁴/g, '^4');
    normalized = normalized.replace(/\^\^/g, '^');

    return normalized;
  };

  const createEvaluator = (expression, variableName = 'x') => {
    const safeExpression = normalizeExpression(expression);
    const compiled = math.compile(safeExpression);

    return (value) => {
      try {
        const scope = {};
        scope[variableName] = value;
        if (variableName === 'theta') {
          scope.x = value;
        }
        const evaluated = compiled.evaluate(scope);
        if (typeof evaluated === 'number' && Number.isFinite(evaluated)) {
          return evaluated;
        }
        return NaN;
      } catch (err) {
        return NaN;
      }
    };
  };

  const evaluateExpression = (expression, variableValue, variableName = 'x') => {
    const evaluator = createEvaluator(expression, variableName);
    return evaluator(variableValue);
  };

  const formatNumber = (value, digits = 3) => {
    if (!Number.isFinite(value)) return 'undefined';
    const rounded = Number(value).toFixed(digits);
    return Number(rounded).toString();
  };

  const numericIntegral = (fn, a, b, samples = 3000) => {
    if (!Number.isFinite(a) || !Number.isFinite(b)) return NaN;
    const lower = Math.min(a, b);
    const upper = Math.max(a, b);
    let sum = 0;
    const step = (upper - lower) / samples;

    for (let i = 0; i < samples; i++) {
      const x = lower + (i + 0.5) * step;
      const y = fn(x);
      if (Number.isFinite(y)) {
        sum += y * step;
      }
    }

    return sum;
  };

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const d2r = (deg) => (deg * Math.PI) / 180;
  const r2d = (rad) => (rad * 180) / Math.PI;

  globalScope.MathEngine = {
    normalizeExpression,
    createEvaluator,
    evaluateExpression,
    formatNumber,
    numericIntegral,
    clamp,
    d2r,
    r2d,
    safeMath: math
  };
})();
