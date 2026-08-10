(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};

  const setStatus = (moduleName, equationText) => {
    const moduleStatus = document.getElementById('module-status');
    const equationStatus = document.getElementById('equation-status');
    if (moduleStatus) moduleStatus.textContent = `Module: ${moduleName}`;
    if (equationStatus) equationStatus.textContent = `Equation: ${equationText || 'None'}`;
    document.getElementById('active-equation-box').textContent = equationText || 'None';
  };

  const switchModule = (moduleName) => {
    document.querySelectorAll('.module-panel').forEach((panel) => {
      const active = panel.dataset.module === moduleName;
      panel.classList.toggle('active', active);
    });

    document.querySelectorAll('.nav-item').forEach((button) => {
      button.classList.toggle('active', button.dataset.module === moduleName);
    });

    const nameMap = {
      dashboard: 'Dashboard',
      trigonometry: 'Trigonometry',
      calculus: 'Calculus',
      geometry: 'Coordinate Geometry',
      polar: 'Polar Coordinates',
      spirals: 'Spirals',
      vectors: 'Vectors',
      motion: 'Motion & Kinematics',
      forces: 'Forces',
      energy: 'Energy',
      waves: 'Waves & Oscillations',
      optics: 'Optics',
      threeD: '3D Laboratory',
      'formula-library': 'Formula Library'
    };

    setStatus(nameMap[moduleName] || 'Dashboard', 'None');
  };

  const renderFormulaLibrary = () => {
    const list = document.getElementById('formula-list');
    if (!list) return;

    const formulas = [
      { category: 'Trigonometry', title: 'Sine law', formula: 'a/sin(A) = b/sin(B) = c/sin(C)', explanation: 'Triangles and angle relationships.' },
      { category: 'Trigonometry', title: 'Wave form', formula: 'y = A sin(Bx + C) + D', explanation: 'Amplitude, frequency, phase, and offset.' },
      { category: 'Calculus', title: 'Derivative', formula: 'd/dx f(x) = lim_{h→0} (f(x+h)-f(x))/h', explanation: 'Instantaneous rate of change.' },
      { category: 'Calculus', title: 'Integral', formula: '∫ f(x) dx', explanation: 'Accumulated area or total change.' },
      { category: 'Geometry', title: 'Distance', formula: 'd = √((x₂-x₁)² + (y₂-y₁)²)', explanation: 'Euclidean distance between points.' },
      { category: 'Vectors', title: 'Magnitude', formula: '|v| = √(vₓ² + vᵧ²)', explanation: 'Vector length in cartesian space.' },
      { category: 'Kinematics', title: 'Projectile range', formula: 'R = v₀² sin(2θ) / g', explanation: 'Horizontal range with no air resistance.' },
      { category: 'Forces', title: 'Newton II', formula: 'F = ma', explanation: 'Net force equals mass times acceleration.' },
      { category: 'Energy', title: 'Kinetic energy', formula: 'KE = 1/2 mv²', explanation: 'Energy of motion.' },
      { category: 'Waves', title: 'Wave speed', formula: 'v = f λ', explanation: 'Wave propagation speed.' },
      { category: 'Optics', title: 'Snell law', formula: 'n₁ sin θ₁ = n₂ sin θ₂', explanation: 'Refraction across media boundaries.' }
    ];

    const search = document.getElementById('formula-search');
    const filterValue = (search && search.value) ? search.value.toLowerCase() : '';
    const filtered = formulas.filter((entry) => {
      return entry.title.toLowerCase().includes(filterValue)
        || entry.formula.toLowerCase().includes(filterValue)
        || entry.category.toLowerCase().includes(filterValue);
    });

    list.innerHTML = filtered.map((formula) => `
      <article class="formula-card">
        <h4>${formula.category}: ${formula.title}</h4>
        <code>${formula.formula}</code>
        <div class="formula-meta">${formula.explanation}</div>
        <button type="button" data-formula="${formula.title}">Visualize</button>
      </article>
    `).join('');

    list.querySelectorAll('button[data-formula]').forEach((button) => {
      button.addEventListener('click', () => {
        const target = button.dataset.formula.toLowerCase();
        if (target.includes('wave')) switchModule('waves');
        else if (target.includes('projectile')) switchModule('motion');
        else if (target.includes('newton') || target.includes('force')) switchModule('forces');
        else if (target.includes('deriv') || target.includes('integral')) switchModule('calculus');
        else if (target.includes('distance') || target.includes('vector')) switchModule('geometry');
        else switchModule('trigonometry');
      });
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.nav-item').forEach((button) => {
      button.addEventListener('click', () => switchModule(button.dataset.module));
    });

    document.getElementById('dashboard-reset')?.addEventListener('click', () => {
      globalScope.app?.resetDashboardView?.();
    });

    document.getElementById('zoom-in-btn')?.addEventListener('click', () => {
      globalScope.app?.zoomMainGraph?.(0.85);
    });

    document.getElementById('zoom-out-btn')?.addEventListener('click', () => {
      globalScope.app?.zoomMainGraph?.(1.15);
    });

    document.getElementById('reset-view-btn')?.addEventListener('click', () => {
      globalScope.app?.resetDashboardView?.();
    });

    document.getElementById('fullscreen-btn')?.addEventListener('click', () => {
      const panel = document.querySelector('#mainGraphCanvas')?.closest('.graph-panel');
      if (!panel) return;
      if (!document.fullscreenElement) {
        panel.requestFullscreen?.();
      } else {
        document.exitFullscreen?.();
      }
    });

    const search = document.getElementById('formula-search');
    search?.addEventListener('input', renderFormulaLibrary);

    renderFormulaLibrary();
    switchModule('dashboard');
  });

  globalScope.UI = { setStatus, switchModule, renderFormulaLibrary };
})();
