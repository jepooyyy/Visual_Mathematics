(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};
  const MathEngine = globalScope.MathEngine;

  const trigGraph = () => {
    const canvas = document.getElementById('trigCanvas');
    const unitCanvas = document.getElementById('unitCircleCanvas');
    if (!canvas || !unitCanvas) return;

    const graph = new globalScope.GraphCanvas('trigCanvas', { xmin: -10, xmax: 10, ymin: -5, ymax: 5 });
    const a = Number(document.getElementById('trig-a').value);
    const b = Number(document.getElementById('trig-b').value);
    const c = Number(document.getElementById('trig-c').value);
    const d = Number(document.getElementById('trig-d').value);
    const mode = document.getElementById('trig-mode').value;
    const fnMap = {
      sin: (x) => a * Math.sin(b * x + c) + d,
      cos: (x) => a * Math.cos(b * x + c) + d,
      tan: (x) => a * Math.tan(b * x + c) + d,
      sec: (x) => a / Math.cos(b * x + c) + d,
      csc: (x) => a / Math.sin(b * x + c) + d,
      cot: (x) => a / Math.tan(b * x + c) + d,
      asin: (x) => a * Math.asin(Math.sin(b * x + c)) + d,
      acos: (x) => a * Math.acos(Math.cos(b * x + c)) + d,
      atan: (x) => a * Math.atan(b * x + c) + d
    };

    graph.drawGrid();
    graph.drawCurve((x) => fnMap[mode](x), { color: '#78e3ff', width: 2.5 });

    const equationBox = document.getElementById('trig-equation');
    equationBox.textContent = `y = ${a.toFixed(2)} ${mode === 'sin' ? 'sin' : mode === 'cos' ? 'cos' : mode === 'tan' ? 'tan' : mode === 'sec' ? 'sec' : mode === 'csc' ? 'csc' : mode === 'cot' ? 'cot' : mode === 'asin' ? 'asin' : mode === 'acos' ? 'acos' : 'atan'}(${b.toFixed(2)}x ${c >= 0 ? '+' : '-'} ${Math.abs(c).toFixed(2)}) ${d >= 0 ? '+' : '-'} ${Math.abs(d).toFixed(2)}`;

    const unitCtx = unitCanvas.getContext('2d');
    const cx = unitCanvas.width / 2;
    const cy = unitCanvas.height / 2;
    const radius = 80;
    const t = (performance.now() * 0.001) * (b * 0.7 + 0.8);
    const x = Math.cos(t), y = Math.sin(t);
    const px = cx + x * radius;
    const py = cy + y * radius;

    unitCtx.clearRect(0, 0, unitCanvas.width, unitCanvas.height);
    unitCtx.strokeStyle = 'rgba(120, 227, 255, 0.35)';
    unitCtx.beginPath();
    unitCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    unitCtx.stroke();

    unitCtx.beginPath();
    unitCtx.moveTo(cx, cy);
    unitCtx.lineTo(px, cy);
    unitCtx.strokeStyle = 'rgba(120, 227, 255, 0.75)';
    unitCtx.stroke();

    unitCtx.beginPath();
    unitCtx.moveTo(cx, cy);
    unitCtx.lineTo(cx, py);
    unitCtx.strokeStyle = 'rgba(164, 131, 255, 0.75)';
    unitCtx.stroke();

    unitCtx.beginPath();
    unitCtx.moveTo(cx, cy);
    unitCtx.lineTo(px, py);
    unitCtx.strokeStyle = 'rgba(255, 215, 106, 0.8)';
    unitCtx.stroke();

    unitCtx.beginPath();
    unitCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    unitCtx.strokeStyle = 'rgba(255,255,255,0.12)';
    unitCtx.stroke();

    unitCtx.beginPath();
    unitCtx.arc(px, py, 6, 0, Math.PI * 2);
    unitCtx.fillStyle = '#78e3ff';
    unitCtx.fill();

    unitCtx.fillStyle = '#dfeeff';
    unitCtx.font = '12px Inter';
    unitCtx.fillText(`θ = ${t.toFixed(2)} rad`, 10, 20);
    unitCtx.fillText(`sin θ = ${y.toFixed(3)}`, 10, 38);
    unitCtx.fillText(`cos θ = ${x.toFixed(3)}`, 10, 56);
    unitCtx.fillText(`tan θ = ${(y / x).toFixed(3)}`, 10, 74);
    unitCtx.fillText(`x = ${x.toFixed(3)}`, 10, 92);
    unitCtx.fillText(`y = ${y.toFixed(3)}`, 10, 110);

    document.getElementById('module-status').textContent = 'Module: Trigonometry';
    document.getElementById('equation-status').textContent = `Equation: ${equationBox.textContent}`;
  };

  document.addEventListener('DOMContentLoaded', () => {
    const controls = ['trig-a', 'trig-b', 'trig-c', 'trig-d', 'trig-mode'];
    controls.forEach((id) => {
      const el = document.getElementById(id);
      el?.addEventListener('input', trigGraph);
    });

    const play = document.querySelector('[data-action="trig-play"]');
    const pause = document.querySelector('[data-action="trig-pause"]');
    const reset = document.querySelector('[data-action="trig-reset"]');

    let trigLoopActive = false;
    const base = { a: 1.5, b: 1.2, c: 0.3, d: 0.3 };

    const trigger = () => trigGraph();
    play?.addEventListener('click', () => {
      if (trigLoopActive) return;
      trigLoopActive = true;
      globalScope.AnimationEngine.start('trig', (_, time) => {
        const c = Number(document.getElementById('trig-c').value);
        const next = c + 0.012 * (time / 1000);
        document.getElementById('trig-c').value = next.toFixed(3);
        trigGraph();
      });
    });
    pause?.addEventListener('click', () => {
      trigLoopActive = false;
      globalScope.AnimationEngine.pause('trig');
    });
    reset?.addEventListener('click', () => {
      trigLoopActive = false;
      globalScope.AnimationEngine.pause('trig');
      document.getElementById('trig-a').value = base.a;
      document.getElementById('trig-b').value = base.b;
      document.getElementById('trig-c').value = base.c;
      document.getElementById('trig-d').value = base.d;
      trigGraph();
    });

    trigGraph();
  });
})();
