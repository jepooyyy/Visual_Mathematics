(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};

  const tutorials = {
    derivative: {
      title: 'Understanding the Derivative',
      content: 'A derivative measures how a function changes at a specific instant. On a graph, it tells you the slope of the tangent line at a point. If the function is position, the derivative gives velocity.'
    },
    trig: {
      title: 'Trigonometric Waves',
      content: 'Sine and cosine repeat every 2π. The amplitude changes height, the frequency changes how quickly waves oscillate, and the phase shifts the graph left or right.'
    },
    vectors: {
      title: 'Vectors in Motion',
      content: 'Vectors combine direction and magnitude. They are useful for projectile motion, waves, and force diagrams because both size and direction affect the result.'
    },
    physics: {
      title: 'Forces and Energy',
      content: 'Newton’s second law relates force and acceleration; energy helps explain how motion transfers and transforms. Looking at both helps connect algebraic models to physical behavior.'
    }
  };

  const openTutorial = (key) => {
    const tutorial = tutorials[key] || tutorials.derivative;
    const modal = document.getElementById('tutorial-modal');
    const title = document.getElementById('tutorial-title');
    const content = document.getElementById('tutorial-content');
    if (!modal || !title || !content) return;
    title.textContent = tutorial.title;
    content.innerHTML = `<p>${tutorial.content}</p>`;
    modal.classList.remove('hidden');
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('tutorial-close')?.addEventListener('click', () => {
      document.getElementById('tutorial-modal')?.classList.add('hidden');
    });

    const tutorialKeys = Object.keys(tutorials);
    window.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 't') {
        event.preventDefault();
        openTutorial(tutorialKeys[Math.floor(Math.random() * tutorialKeys.length)]);
      }
    });
  });

  globalScope.Tutorials = { openTutorial, tutorials };
})();
