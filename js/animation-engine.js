(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};

  class AnimationEngine {
    constructor() {
      this.rafId = null;
      this.loopMap = new Map();
      this.lastTimestamp = 0;
      this.fpsValues = [];
    }

    start(loopName, callback) {
      this.loopMap.set(loopName, callback);
      if (!this.rafId) {
        this.rafId = requestAnimationFrame(this.tick.bind(this));
      }
    }

    pause(loopName) {
      if (loopName && this.loopMap.has(loopName)) {
        this.loopMap.delete(loopName);
      }
      if (this.loopMap.size === 0 && this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    stopAll() {
      this.loopMap.clear();
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    tick(timestamp) {
      const dt = Math.min((timestamp - this.lastTimestamp) / 1000 || 0.016, 0.032);
      this.lastTimestamp = timestamp;

      const fps = 1 / Math.max(dt, 0.001);
      this.fpsValues.push(fps);
      if (this.fpsValues.length > 40) this.fpsValues.shift();
      const avgFps = this.fpsValues.reduce((sum, value) => sum + value, 0) / this.fpsValues.length;
      const status = document.getElementById('fps-status');
      if (status) {
        status.textContent = `FPS: ${Math.round(avgFps)}`;
      }

      for (const callback of this.loopMap.values()) {
        callback(dt, timestamp);
      }

      this.rafId = requestAnimationFrame(this.tick.bind(this));
    }
  }

  globalScope.AnimationEngine = new AnimationEngine();
})();
