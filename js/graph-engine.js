(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};
  const MathEngine = globalScope.MathEngine;

  class GraphCanvas {
    constructor(canvasId, options = {}) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) {
        throw new Error(`Canvas with id "${canvasId}" not found.`);
      }
      this.ctx = this.canvas.getContext('2d');
      this.options = Object.assign({
        xmin: -10,
        xmax: 10,
        ymin: -8,
        ymax: 8,
        padding: 42,
        gridColor: 'rgba(120, 227, 255, 0.12)',
        axisColor: 'rgba(120, 227, 255, 0.42)',
        labelColor: 'rgba(180, 220, 255, 0.8)',
        background: '#06131e'
      }, options);

      this.view = {
        xmin: this.options.xmin,
        xmax: this.options.xmax,
        ymin: this.options.ymin,
        ymax: this.options.ymax
      };

      this.pointer = { x: 0, y: 0, dragging: false };
      this.handleResize();
      this.bindEvents();
    }

    handleResize() {
      const ratio = window.devicePixelRatio || 1;
      const rect = this.canvas.getBoundingClientRect();
      this.width = rect.width;
      this.height = rect.height;
      this.canvas.width = Math.max(320, rect.width * ratio);
      this.canvas.height = Math.max(180, rect.height * ratio);
      this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      this.ctx.scale(ratio, ratio);
    }

    bindEvents() {
      const canvas = this.canvas;
      canvas.addEventListener('pointerdown', (event) => {
        this.pointer.dragging = true;
        this.pointer.x = event.clientX;
        this.pointer.y = event.clientY;
      });

      canvas.addEventListener('pointermove', (event) => {
        if (!this.pointer.dragging) {
          const pos = this.toWorld(event.clientX, event.clientY);
          this.lastWorld = pos;
          return;
        }

        const dx = event.clientX - this.pointer.x;
        const dy = event.clientY - this.pointer.y;
        const worldDx = (dx / this.width) * (this.view.xmax - this.view.xmin);
        const worldDy = (dy / this.height) * (this.view.ymax - this.view.ymin);

        this.view.xmin -= worldDx;
        this.view.xmax -= worldDx;
        this.view.ymin += worldDy;
        this.view.ymax += worldDy;

        this.pointer.x = event.clientX;
        this.pointer.y = event.clientY;
      });

      canvas.addEventListener('pointerup', () => {
        this.pointer.dragging = false;
      });

      canvas.addEventListener('pointerleave', () => {
        this.pointer.dragging = false;
      });

      canvas.addEventListener('wheel', (event) => {
        event.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const mx = event.clientX - rect.left;
        const my = event.clientY - rect.top;
        const worldX = this.toWorld(mx, my).x;
        const worldY = this.toWorld(mx, my).y;
        const factor = event.deltaY < 0 ? 0.9 : 1.1;
        const width = this.view.xmax - this.view.xmin;
        const height = this.view.ymax - this.view.ymin;

        this.view.xmin = worldX - (worldX - this.view.xmin) * factor;
        this.view.xmax = worldX + (this.view.xmax - worldX) * factor;
        this.view.ymin = worldY - (worldY - this.view.ymin) * factor;
        this.view.ymax = worldY + (this.view.ymax - worldY) * factor;
      }, { passive: false });
    }

    setView(xmin, xmax, ymin, ymax) {
      this.view.xmin = xmin;
      this.view.xmax = xmax;
      this.view.ymin = ymin;
      this.view.ymax = ymax;
    }

    resetView() {
      this.view = {
        xmin: this.options.xmin,
        xmax: this.options.xmax,
        ymin: this.options.ymin,
        ymax: this.options.ymax
      };
    }

    zoom(amount, centerX = this.width * 0.5, centerY = this.height * 0.5) {
      const world = this.toWorld(centerX, centerY);
      const xRange = this.view.xmax - this.view.xmin;
      const yRange = this.view.ymax - this.view.ymin;
      const newXRange = xRange * amount;
      const newYRange = yRange * amount;
      const xCenter = world.x;
      const yCenter = world.y;

      this.view.xmin = xCenter - (newXRange * 0.5);
      this.view.xmax = xCenter + (newXRange * 0.5);
      this.view.ymin = yCenter - (newYRange * 0.5);
      this.view.ymax = yCenter + (newYRange * 0.5);
    }

    toCanvas(worldX, worldY) {
      const x = ((worldX - this.view.xmin) / (this.view.xmax - this.view.xmin)) * this.width;
      const y = this.height - ((worldY - this.view.ymin) / (this.view.ymax - this.view.ymin)) * this.height;
      return { x, y };
    }

    toWorld(screenX, screenY) {
      const x = this.view.xmin + ((screenX / this.width) * (this.view.xmax - this.view.xmin));
      const y = this.view.ymax - ((screenY / this.height) * (this.view.ymax - this.view.ymin));
      return { x, y };
    }

    drawGrid() {
      const { ctx, width, height } = this;
      const { xmin, xmax, ymin, ymax } = this.view;
      const xStep = (xmax - xmin) / 20;
      const yStep = (ymax - ymin) / 18;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = this.options.background;
      ctx.fillRect(0, 0, width, height);

      for (let i = Math.ceil(xmin / xStep); i <= Math.ceil(xmax / xStep); i++) {
        const worldX = i * xStep;
        const p = this.toCanvas(worldX, 0);
        ctx.beginPath();
        ctx.moveTo(p.x, 0);
        ctx.lineTo(p.x, height);
        ctx.strokeStyle = this.options.gridColor;
        ctx.lineWidth = 1;
        ctx.stroke();

        if (Math.abs(worldX) < 1e-8) continue;
        ctx.fillStyle = this.options.labelColor;
        ctx.font = '11px Inter';
        ctx.fillText(worldX.toFixed(1), p.x + 4, height / 2 - 8);
      }

      for (let j = Math.ceil(ymin / yStep); j <= Math.ceil(ymax / yStep); j++) {
        const worldY = j * yStep;
        const p = this.toCanvas(0, worldY);
        ctx.beginPath();
        ctx.moveTo(0, p.y);
        ctx.lineTo(width, p.y);
        ctx.strokeStyle = this.options.gridColor;
        ctx.stroke();

        if (Math.abs(worldY) < 1e-8) continue;
        ctx.fillStyle = this.options.labelColor;
        ctx.font = '11px Inter';
        ctx.fillText(worldY.toFixed(1), width / 2 + 8, p.y - 4);
      }

      ctx.beginPath();
      ctx.moveTo(this.toCanvas(0, ymin).x, this.toCanvas(0, ymin).y);
      ctx.lineTo(this.toCanvas(0, ymax).x, this.toCanvas(0, ymax).y);
      ctx.strokeStyle = this.options.axisColor;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(this.toCanvas(xmin, 0).x, this.toCanvas(xmin, 0).y);
      ctx.lineTo(this.toCanvas(xmax, 0).x, this.toCanvas(xmax, 0).y);
      ctx.strokeStyle = this.options.axisColor;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const origin = this.toCanvas(0, 0);
      ctx.beginPath();
      ctx.arc(origin.x, origin.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(120, 227, 255, 0.8)';
      ctx.fill();
    }

    drawCurve(evaluator, options = {}) {
      const { color = '#78e3ff', width = 2, strokeStyle = 'solid', samples = 700, variableName = 'x' } = options;
      const points = [];
      const xMin = this.view.xmin;
      const xMax = this.view.xmax;
      const dx = (xMax - xMin) / samples;

      for (let i = 0; i <= samples; i++) {
        const x = xMin + i * dx;
        const value = evaluator(x, variableName);
        if (!Number.isFinite(value)) continue;
        points.push(this.toCanvas(x, value));
      }

      if (!points.length) return;

      this.ctx.beginPath();
      this.ctx.lineWidth = width;
      this.ctx.strokeStyle = color;
      this.ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        this.ctx.lineTo(points[i].x, points[i].y);
      }
      this.ctx.stroke();
    }

    drawPolarCurve(evaluator, options = {}) {
      const { color = '#8d7dff', width = 2, samples = 900 } = options;
      const points = [];
      for (let i = 0; i <= samples; i++) {
        const theta = -Math.PI + (i / samples) * (2 * Math.PI);
        const r = evaluator(theta);
        if (!Number.isFinite(r)) continue;
        const x = r * Math.cos(theta);
        const y = r * Math.sin(theta);
        const p = this.toCanvas(x, y);
        points.push(p);
      }

      if (!points.length) return;
      this.ctx.beginPath();
      this.ctx.lineWidth = width;
      this.ctx.strokeStyle = color;
      this.ctx.moveTo(points[0].x, points[0].y);
      points.slice(1).forEach((point) => this.ctx.lineTo(point.x, point.y));
      this.ctx.stroke();
    }

    drawPoint(x, y, color = '#78e3ff', radius = 4) {
      const p = this.toCanvas(x, y);
      this.ctx.beginPath();
      this.ctx.fillStyle = color;
      this.ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      this.ctx.fill();
    }

    drawVector(x1, y1, x2, y2, color = '#b0f2ff', label = '') {
      const base1 = this.toCanvas(x1, y1);
      const base2 = this.toCanvas(x2, y2);
      this.ctx.beginPath();
      this.ctx.moveTo(base1.x, base1.y);
      this.ctx.lineTo(base2.x, base2.y);
      this.ctx.strokeStyle = color;
      this.ctx.lineWidth = 2;
      this.ctx.stroke();

      const angle = Math.atan2(base2.y - base1.y, base2.x - base1.x);
      const len = 10;
      this.ctx.beginPath();
      this.ctx.moveTo(base2.x, base2.y);
      this.ctx.lineTo(base2.x - len * Math.cos(angle - Math.PI / 6), base2.y - len * Math.sin(angle - Math.PI / 6));
      this.ctx.lineTo(base2.x - len * Math.cos(angle + Math.PI / 6), base2.y - len * Math.sin(angle + Math.PI / 6));
      this.ctx.closePath();
      this.ctx.fillStyle = color;
      this.ctx.fill();

      if (label) {
        this.ctx.fillStyle = '#d8ebff';
        this.ctx.font = '12px Inter';
        this.ctx.fillText(label, base2.x + 8, base2.y - 8);
      }
    }

    drawText(text, x, y, color = '#d8ebff', size = 12) {
      const p = this.toCanvas(x, y);
      this.ctx.fillStyle = color;
      this.ctx.font = `${size}px Inter`;
      this.ctx.fillText(text, p.x + 8, p.y - 8);
    }

    drawFilledArea(startX, endX, evaluator, color = 'rgba(120, 227, 255, 0.15)') {
      const points = [];
      const samples = 250;
      const xMin = Math.min(startX, endX);
      const xMax = Math.max(startX, endX);
      const dx = (xMax - xMin) / samples;

      for (let i = 0; i <= samples; i++) {
        const x = xMin + i * dx;
        const y = evaluator(x);
        const p = this.toCanvas(x, y);
        points.push(p);
      }

      const left = this.toCanvas(xMin, 0);
      const right = this.toCanvas(xMax, 0);
      this.ctx.beginPath();
      this.ctx.moveTo(left.x, left.y);
      points.forEach((point) => this.ctx.lineTo(point.x, point.y));
      this.ctx.lineTo(right.x, right.y);
      this.ctx.closePath();
      this.ctx.fillStyle = color;
      this.ctx.fill();
    }
  }

  globalScope.GraphCanvas = GraphCanvas;
})();
