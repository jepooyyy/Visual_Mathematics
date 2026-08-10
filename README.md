# TRI-CALC PHYSICS VISUALIZER

A futuristic educational mathematics and physics laboratory built in plain HTML, CSS, and ES6 JavaScript. The app is designed to run directly in Visual Studio Code using the Live Server extension, with no backend required.

## Features

- Interactive dashboard with status indicators and live coordinate readout
- Trigonometry lab with sine/cosine/tangent family controls and unit-circle animation
- Calculus lab with derivative, tangent, secant, and integral visualization
- Coordinate geometry with point, line, midpoint, and distance calculations
- Polar graphing for classic polar equations
- Spiral visualizations including Archimedean, logarithmic, Fermat, golden-ratio, and rose curves
- Vector operations and physics motion simulations
- Forces, energy, waves, optics, and 3D-inspired laboratory views
- Formula library with search and quick module navigation
- Responsive dark futuristic UI with glassmorphism panels and glowing cyan accents

## Project structure

```text
tri-calc-physics/
├── index.html
├── README.md
├── css/
│   ├── main.css
│   ├── dashboard.css
│   ├── graph.css
│   └── animations.css
├── js/
│   ├── app.js
│   ├── graph-engine.js
│   ├── math-engine.js
│   ├── animation-engine.js
│   ├── physics-engine.js
│   ├── trig.js
│   ├── calculus.js
│   ├── geometry.js
│   ├── polar.js
│   ├── spirals.js
│   ├── vectors.js
│   ├── motion.js
│   ├── forces.js
│   ├── energy.js
│   ├── waves.js
│   ├── optics.js
│   ├── three-lab.js
│   └── ui.js
├── assets/
│   ├── icons/
│   └── sounds/
└── lib/
```

## Run in Visual Studio Code

1. Open the folder `tri-calc-physics` in VS Code.
2. Install the Live Server extension if it is not already installed.
3. Open `index.html`.
4. Right-click the editor and select "Open with Live Server".
5. The app will launch in your default browser with a local web server.

You can also run it from a terminal with:

```bash
cd tri-calc-physics
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Architecture overview

### Graph engine

The shared graph system is implemented in `js/graph-engine.js`. It provides:

- Cartesian grid drawing
- Axis and origin rendering
- Zooming and panning
- Coordinate conversion between screen and world space
- Reusable curve rendering for mathematical functions and polar equations
- Vector drawing and region fill logic

This design keeps all modules aligned to one consistent coordinate system instead of building isolated graph implementations.

### Math engine

The expression parser and numeric helpers are located in `js/math-engine.js`.

- Expressions are normalized before evaluation.
- `math.js` is used to evaluate safely in a controlled browser environment.
- Invalid expressions return `NaN` instead of crashing the UI.
- Numeric integration and conversion helpers are provided for calculus and physics views.

### Animation engine

`js/animation-engine.js` uses `requestAnimationFrame` to manage smooth animations across modules. Each visual can register a loop and pause or reset without reloading the page.

### Physics engine

`js/physics-engine.js` provides reusable formulas for:

- projectile motion metrics
- spring motion
- wave speed
- vector magnitude and dot product
- force acceleration
- kinetic and potential energy

## How to add a new equation

1. Open the appropriate module script, such as `js/trig.js` or `js/polar.js`.
2. Add a control in the HTML if needed.
3. Use `GraphCanvas.drawCurve()` or `GraphCanvas.drawPolarCurve()` to render the curve.
4. Keep the equation formula and the display label synchronized.
5. Ensure invalid or undefined outputs are handled safely.

Example:

```js
const graph = new TriCalc.GraphCanvas('myCanvas', { xmin: -10, xmax: 10, ymin: -8, ymax: 8 });
graph.drawGrid();
graph.drawCurve((x) => Math.sin(x) + 0.5 * x, { color: '#78e3ff', width: 2.2 });
```

## How to add a new physics simulation

1. Add the UI controls in the relevant module section of `index.html`.
2. Implement the computation in a module script or the shared physics engine.
3. Use the graph engine to draw the trajectory or vectors.
4. Connect all sliders to update the display immediately.
5. If it is a continuous animation, register it via `AnimationEngine.start()`.

## How to add a new spiral type

1. Extend the spiral type logic in `js/spirals.js`.
2. Add a case to the selector in `index.html`.
3. Define the radius function in polar form, such as `r = a + bθ` or `r = a e^(bθ)`.
4. Update the readout string to reflect the new formula.
5. Keep particles and animation parameters compatible with the current drawing code.

## Troubleshooting

### Page does not load

- Make sure the project folder is opened directly in VS Code.
- Ensure Live Server is installed.
- Open the page via Live Server instead of double-clicking the file.

### Scripts are not working

- Check the browser console.
- Confirm that `index.html` includes the script tags in the correct order.
- Ensure the CDN connections to math.js and Three.js can reach the internet.

### Graphs are blank

- Confirm the canvas element exists in the DOM.
- Ensure the matching script file is loaded after the canvas is defined.
- Validate that the equation function returns finite numbers.

### Animation is stuttering

- Reduce the number of sampled points or particle count.
- Avoid heavy work inside high-frequency animation loops.
- Use requestAnimationFrame as the app already does.

## Notes

- The app relies on CDN-loaded external libraries for math and 3D support.
- The design intentionally emphasizes mathematical clarity over decorative excess.
- All visualizations are implemented as real, interactive canvas-based displays rather than static mockups.

## Verification

The project has been tested in a local browser session. The app loads successfully and runs without a fatal page error.
