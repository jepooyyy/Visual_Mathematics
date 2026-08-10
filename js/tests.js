(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};

  const questionBank = {
    trigonometry: [
      { prompt: 'What is the period of sin(x)?', options: ['π', '2π', 'π/2', '4π'], answer: '2π', hint: 'Sine repeats every full rotation.' },
      { prompt: 'Which function gives the slope of tan(x)?', options: ['sin(x)', 'cos(x)', 'sec^2(x)', 'cot(x)'], answer: 'sec^2(x)', hint: 'Derivative of tangent is one plus tangent squared.' }
    ],
    calculus: [
      { prompt: 'The derivative of x^2 is:', options: ['x', '2x', 'x^3', '2'], answer: '2x', hint: 'Power rule: n x^(n-1).' },
      { prompt: 'What does ∫ f(x) dx represent?', options: ['Slope', 'Area under curve', 'Maximum value', 'Inverse function'], answer: 'Area under curve', hint: 'Integrals accumulate change.' }
    ],
    vectors: [
      { prompt: 'A vector has:', options: ['Only magnitude', 'Only direction', 'Magnitude and direction', 'A fixed angle'], answer: 'Magnitude and direction', hint: 'Direction matters as much as size.' }
    ],
    physics: [
      { prompt: 'Newton’s second law is:', options: ['F = mv', 'F = ma', 'E = mc²', 'v = d/t'], answer: 'F = ma', hint: 'Force equals mass times acceleration.' }
    ]
  };

  const state = {
    current: null,
    score: 0,
    attempts: 0,
    history: []
  };

  const updateUI = () => {
    const scoreEl = document.getElementById('test-score');
    const attemptsEl = document.getElementById('test-attempts');
    const masteryEl = document.getElementById('test-mastery');
    const historyEl = document.getElementById('test-history');
    const questionEl = document.getElementById('test-question-container');

    if (scoreEl) scoreEl.textContent = `${Math.round((state.score / Math.max(state.attempts, 1)) * 100)}%`;
    if (attemptsEl) attemptsEl.textContent = String(state.attempts);
    if (masteryEl) masteryEl.textContent = globalScope.LearningCore?.masteryStatus?.(state.score / Math.max(state.attempts, 1)) || 'Learning';
    if (historyEl) historyEl.textContent = state.history.length ? state.history.map((entry) => `${entry.topic}: ${entry.outcome}`).join(' | ') : 'No history available.';
    if (questionEl && state.current) {
      const questionHtml = `
        <p><strong>${state.current.prompt}</strong></p>
        ${state.current.options.map((option) => `<button class="choice-btn" data-choice="${option}">${option}</button>`).join('')}
        <div class="equation-box"><small>Hint: ${state.current.hint}</small></div>
      `;
      questionEl.innerHTML = questionHtml;
      questionEl.querySelectorAll('.choice-btn').forEach((button) => {
        button.addEventListener('click', () => submitAnswer(button.dataset.choice));
      });
    }
  };

  const pickQuestion = (topic = 'all', difficulty = 'Easy') => {
    const pool = topic === 'all'
      ? Object.entries(questionBank).flatMap(([key, list]) => list.map((question) => ({ ...question, topic: key })))
      : (questionBank[topic] || []).map((question) => ({ ...question, topic }));

    const filtered = pool.filter((question) => {
      if (difficulty === 'Easy') return true;
      if (difficulty === 'Medium') return question.topic !== 'physics';
      if (difficulty === 'Hard') return ['calculus', 'trigonometry'].includes(question.topic);
      return question.topic === 'calculus' || question.topic === 'physics';
    });

    return filtered[Math.floor(Math.random() * filtered.length)] || null;
  };

  const submitAnswer = (value) => {
    if (!state.current) return;
    const currentQuestion = state.current;
    state.attempts += 1;
    const correct = value === currentQuestion.answer;
    state.score += correct ? 1 : 0;
    state.history.push({ topic: currentQuestion.topic, outcome: correct ? 'Correct' : `Incorrect: ${currentQuestion.answer}` });
    globalScope.LearningCore?.registerTestResult?.({ topic: currentQuestion.topic, outcome: correct ? 'Correct' : 'Incorrect', timestamp: Date.now() });
    const nextTopic = currentQuestion.topic || 'calculus';
    globalScope.LearningCore?.setMastery?.(nextTopic, Math.min(1, (globalScope.LearningCore?.getMastery?.(nextTopic) || 0.4) + (correct ? 0.1 : -0.05)));
    const resultBox = document.getElementById('test-question-container');
    if (resultBox) {
      resultBox.innerHTML = correct
        ? '<strong>Correct!</strong><div>Nice work. A new challenge is loading.</div>'
        : `<strong>Not quite.</strong><div>The correct answer was <strong>${currentQuestion.answer}</strong>.</div>`;
    }
    updateUI();
    state.current = null;
    setTimeout(() => {
      const topic = document.getElementById('test-topic')?.value || 'all';
      const difficulty = document.getElementById('test-difficulty')?.value || 'Easy';
      loadPracticeRound(topic, difficulty);
    }, 700);
  };

  const loadPracticeRound = (topic = 'all', difficulty = 'Easy') => {
    state.current = pickQuestion(topic, difficulty);
    updateUI();
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('test-practice')?.addEventListener('click', () => {
      const topic = document.getElementById('test-topic')?.value || 'all';
      const difficulty = document.getElementById('test-difficulty')?.value || 'Easy';
      loadPracticeRound(topic, difficulty);
    });

    document.getElementById('test-challenge')?.addEventListener('click', () => {
      loadPracticeRound('all', 'Hard');
    });

    document.getElementById('test-submit')?.addEventListener('click', () => {
      if (!state.current) {
        loadPracticeRound();
      }
    });

    loadPracticeRound();
  });

  globalScope.Tests = { pickQuestion, submitAnswer, loadPracticeRound, state };
})();
