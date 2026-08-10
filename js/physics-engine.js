(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};
  const MathEngine = globalScope.MathEngine;

  const projectileMetrics = (v0, angleDeg, gravity, height0) => {
    const angle = MathEngine.d2r(angleDeg);
    const v0x = v0 * Math.cos(angle);
    const v0y = v0 * Math.sin(angle);
    const tFlight = (v0y + Math.sqrt(v0y * v0y + 2 * gravity * height0)) / gravity;
    const range = v0x * tFlight;
    const maxHeight = height0 + (v0y * v0y) / (2 * gravity);
    return { v0x, v0y, tFlight, range, maxHeight };
  };

  const springPosition = (time, amplitude, angularVelocity, phase = 0) => {
    return amplitude * Math.cos(angularVelocity * time + phase);
  };

  const waveVelocity = (frequency, wavelength) => frequency * wavelength;

  const vectorMagnitude = (x, y) => Math.hypot(x, y);

  const dotProduct = (a, b) => a.x * b.x + a.y * b.y;

  const forceAcceleration = (mass, force) => force / mass;

  const kineticEnergy = (mass, velocity) => 0.5 * mass * velocity * velocity;
  const potentialEnergy = (mass, height, gravity = 9.8) => mass * gravity * height;

  globalScope.PhysicsEngine = {
    projectileMetrics,
    springPosition,
    waveVelocity,
    vectorMagnitude,
    dotProduct,
    forceAcceleration,
    kineticEnergy,
    potentialEnergy
  };
})();
