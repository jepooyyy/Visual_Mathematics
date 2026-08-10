(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};

  function renderCommandPalette(query = '') {
    const palette = document.getElementById('command-palette');
    const results = document.getElementById('command-results');
    if (!palette || !results) return;

    const commands = [
      { label: 'Open Dashboard', action: () => globalScope.UI?.switchModule?.('dashboard') },
      { label: 'Open Learning Lab', action: () => globalScope.UI?.switchModule?.('learning-lab') },
      { label: 'Open Practice & Tests', action: () => globalScope.UI?.switchModule?.('tests') },
      { label: 'Open Whiteboard', action: () => globalScope.UI?.switchModule?.('whiteboard') },
      { label: 'Open Developer Self-Test', action: () => globalScope.UI?.switchModule?.('developer') },
      { label: 'Open Calculus', action: () => globalScope.UI?.switchModule?.('calculus') },
      { label: 'Open Trigonometry', action: () => globalScope.UI?.switchModule?.('trigonometry') },
      { label: 'Show derivative tutorial', action: () => globalScope.Tutorials?.openTutorial?.('derivative') },
      { label: 'Show physics tutorial', action: () => globalScope.Tutorials?.openTutorial?.('physics') }
    ];

    const filtered = commands.filter((command) => command.label.toLowerCase().includes(query.toLowerCase()));
    results.innerHTML = filtered.map((command) => `
      <div class="command-result" data-action="${command.label}">
        <span>${command.label}</span>
        <small>Run</small>
      </div>
    `).join('');

    results.querySelectorAll('.command-result').forEach((entry) => {
      entry.addEventListener('click', () => {
        const match = commands.find((command) => command.label === entry.dataset.action);
        match?.action?.();
        palette.classList.add('hidden');
      });
    });
  }

  function renderDashboard() {
    const graph = new globalScope.GraphCanvas('mainGraphCanvas', { xmin: -10, xmax: 10, ymin: -8, ymax: 8 });
    graph.drawGrid();
    graph.drawCurve((x) => Math.sin(x), { color: '#78e3ff', width: 2.2 });
    graph.drawCurve((x) => Math.cos(x * 1.15), { color: '#a483ff', width: 2.2 });
    graph.drawVector(-3, 1, 3, 2, '#ffd76a', 'vector');
    document.getElementById('curve-count').textContent = '2';
    document.getElementById('active-equation-box').textContent = 'sin(x), cos(1.15x)';
  }

  globalScope.app = {
    resetDashboardView() {
      const graph = new globalScope.GraphCanvas('mainGraphCanvas', { xmin: -10, xmax: 10, ymin: -8, ymax: 8 });
      graph.resetView();
      renderDashboard();
    },
    zoomMainGraph(factor) {
      const canvas = document.getElementById('mainGraphCanvas');
      if (!canvas) return;
      const graph = new globalScope.GraphCanvas('mainGraphCanvas', { xmin: -10, xmax: 10, ymin: -8, ymax: 8 });
      graph.zoom(factor);
      renderDashboard();
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    const graph = new globalScope.GraphCanvas('mainGraphCanvas', { xmin: -10, xmax: 10, ymin: -8, ymax: 8 });
    graph.drawGrid();
    graph.drawCurve((x) => Math.sin(x), { color: '#78e3ff', width: 2.2 });
    graph.drawCurve((x) => Math.cos(x * 1.15), { color: '#a483ff', width: 2.2 });

    const mainCanvas = document.getElementById('mainGraphCanvas');
    mainCanvas?.addEventListener('pointermove', (event) => {
      const rect = mainCanvas.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const worldX = -10 + x * 20;
      const worldY = 8 - y * 16;
      document.getElementById('coord-x').textContent = worldX.toFixed(2);
      document.getElementById('coord-y').textContent = worldY.toFixed(2);
    });

    const palette = document.getElementById('command-palette');
    const commandInput = document.getElementById('command-input');

    const togglePalette = () => {
      if (!palette) return;
      palette.classList.toggle('hidden');
      if (!palette.classList.contains('hidden')) {
        window.setTimeout(() => commandInput?.focus(), 50);
      }
    };

    document.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        togglePalette();
      }
      if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        togglePalette();
      }
      if (event.key === 'Escape' && palette && !palette.classList.contains('hidden')) {
        palette.classList.add('hidden');
      }
    });

    commandInput?.addEventListener('input', (event) => renderCommandPalette(event.target.value));
    palette?.addEventListener('click', (event) => {
      if (event.target === palette) palette.classList.add('hidden');
    });

    renderDashboard();
    renderCommandPalette('');
  });
})();
