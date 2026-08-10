(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};

  const canvasId = 'whiteboardCanvas';
  const state = {
    drawing: false,
    tool: 'pen',
    size: 4,
    color: '#78e3ff',
    lastX: 0,
    lastY: 0,
    strokes: []
  };

  const getContext = () => document.getElementById(canvasId)?.getContext('2d');

  const setStatus = (message) => {
    const output = document.getElementById('whiteboard-state');
    if (output) output.textContent = message;
  };

  const beginStroke = (event) => {
    const canvas = document.getElementById(canvasId);
    const ctx = getContext();
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((event.clientY - rect.top) / rect.height) * canvas.height;
    state.drawing = true;
    state.lastX = x;
    state.lastY = y;
    state.strokes.push({ tool: state.tool, color: state.color, size: state.size, points: [{ x, y }] });
    setStatus(`Drawing with ${state.tool}.`);
  };

  const continueStroke = (event) => {
    if (!state.drawing) return;
    const canvas = document.getElementById(canvasId);
    const ctx = getContext();
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((event.clientY - rect.top) / rect.height) * canvas.height;
    const stroke = state.strokes[state.strokes.length - 1];
    if (!stroke) return;
    stroke.points.push({ x, y });
    ctx.strokeStyle = stroke.color;
    ctx.lineWidth = stroke.size;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(state.lastX, state.lastY);
    ctx.lineTo(x, y);
    ctx.stroke();
    state.lastX = x;
    state.lastY = y;
  };

  const endStroke = () => {
    state.drawing = false;
    localStorage.setItem('triCalcWhiteboard', JSON.stringify(state.strokes));
    setStatus('Whiteboard saved.');
  };

  const clearBoard = () => {
    const ctx = getContext();
    const canvas = document.getElementById(canvasId);
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    state.strokes = [];
    setStatus('Whiteboard cleared.');
  };

  const saveBoard = () => {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const data = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = data;
    a.download = 'tri-calc-whiteboard.png';
    a.click();
    setStatus('Board exported to PNG.');
  };

  document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById(canvasId);
    const ctx = getContext();
    if (!canvas || !ctx) return;

    canvas.addEventListener('pointerdown', beginStroke);
    canvas.addEventListener('pointermove', continueStroke);
    canvas.addEventListener('pointerup', endStroke);
    canvas.addEventListener('pointerleave', endStroke);

    document.getElementById('wb-pen')?.addEventListener('click', () => {
      state.tool = 'pen';
      setStatus('Pen selected.');
    });
    document.getElementById('wb-eraser')?.addEventListener('click', () => {
      state.tool = 'eraser';
      setStatus('Eraser selected.');
    });
    document.getElementById('wb-clear')?.addEventListener('click', clearBoard);
    document.getElementById('wb-save')?.addEventListener('click', saveBoard);
    document.getElementById('wb-export')?.addEventListener('click', saveBoard);

    document.getElementById('wb-size')?.addEventListener('input', (event) => {
      state.size = Number(event.target.value);
    });
    document.getElementById('wb-color')?.addEventListener('input', (event) => {
      state.color = event.target.value;
    });

    const saved = JSON.parse(localStorage.getItem('triCalcWhiteboard') || '[]');
    if (saved.length) {
      state.strokes = saved;
      saved.forEach((stroke) => {
        if (!stroke.points?.length) return;
        ctx.strokeStyle = stroke.color || '#78e3ff';
        ctx.lineWidth = stroke.size || 4;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.beginPath();
        const first = stroke.points[0];
        ctx.moveTo(first.x, first.y);
        stroke.points.slice(1).forEach((point) => ctx.lineTo(point.x, point.y));
        ctx.stroke();
      });
    }
  });

  globalScope.Whiteboard = { state, clearBoard, saveBoard, setStatus };
})();
