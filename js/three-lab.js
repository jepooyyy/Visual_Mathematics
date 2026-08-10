(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};

  function draw3DLab() {
    const canvas = document.getElementById('threeCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const radius = Number(document.getElementById('three-radius').value);
    const turns = Number(document.getElementById('three-turns').value);
    const t = performance.now() * 0.001;

    ctx.strokeStyle = 'rgba(120, 227, 255, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i <= 300; i++) {
      const angle = (i / 300) * (Math.PI * 2 * turns);
      const x = 160 + radius * 18 * Math.cos(angle + t);
      const y = 250 + radius * 18 * Math.sin(angle + t) * 0.7;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.strokeStyle = 'rgba(164, 131, 255, 0.45)';
    ctx.beginPath();
    for (let i = 0; i <= 300; i++) {
      const angle = (i / 300) * (Math.PI * 2 * turns);
      const x = 160 + radius * 18 * Math.cos(angle + t);
      const y = 250 + radius * 18 * Math.sin(angle + t) * 0.7 + (i / 300) * 90;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    const yBase = 250 + Math.sin(t) * 30;
    ctx.beginPath();
    ctx.arc(160, yBase, 10, 0, Math.PI * 2);
    ctx.fillStyle = '#78e3ff';
    ctx.fill();

    const readout = document.getElementById('three-readout');
    readout.textContent = `x = r cos(t), y = r sin(t), z = at`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    ['three-radius', 'three-turns'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', draw3DLab);
    });
    globalScope.AnimationEngine.start('threeD', () => draw3DLab());
    draw3DLab();
  });
})();
