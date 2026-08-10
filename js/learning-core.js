(function () {
  const globalScope = window.TriCalc = window.TriCalc || {};

  const state = {
    mastery: {
      trigonometry: 0.5,
      calculus: 0.45,
      vectors: 0.42,
      physics: 0.4,
      geometry: 0.55,
      energy: 0.38,
      waves: 0.35
    },
    tests: JSON.parse(localStorage.getItem('triCalcTests') || '[]'),
    experiments: JSON.parse(localStorage.getItem('triCalcExperiments') || '[]'),
    whiteboard: JSON.parse(localStorage.getItem('triCalcWhiteboard') || '{}')
  };

  const masteryStatus = (value) => {
    if (value < 0.25) return 'Needs Review';
    if (value < 0.45) return 'Learning';
    if (value < 0.7) return 'Developing';
    if (value < 0.9) return 'Proficient';
    return 'Mastered';
  };

  const setMastery = (topic, value) => {
    state.mastery[topic] = value;
    localStorage.setItem('triCalcMastery', JSON.stringify(state.mastery));
  };

  const getMastery = (topic) => state.mastery[topic] || 0;

  const generateNextRecommendation = () => {
    const ordered = ['algebra', 'functions', 'trigonometry', 'limits', 'derivatives', 'integrals', 'physics'];
    return ordered[0];
  };

  const saveExperiment = (experiment) => {
    state.experiments.push({ id: Date.now(), ...experiment });
    localStorage.setItem('triCalcExperiments', JSON.stringify(state.experiments));
    return state.experiments[state.experiments.length - 1];
  };

  const saveWhiteboard = (payload) => {
    localStorage.setItem('triCalcWhiteboard', JSON.stringify(payload));
  };

  const getLastTests = () => state.tests;

  const registerTestResult = (result) => {
    state.tests.push(result);
    localStorage.setItem('triCalcTests', JSON.stringify(state.tests));
  };

  const conceptMap = {
    'Unit Circle': ['Sine and Cosine', 'Periodic Functions', 'Derivatives', 'Velocity', 'Waves'],
    'Position': ['Derivative', 'Velocity', 'Acceleration', 'Integration', 'Displacement'],
    'Acceleration': ['Integral', 'Velocity', 'Displacement']
  };

  globalScope.LearningCore = {
    state,
    masteryStatus,
    setMastery,
    getMastery,
    generateNextRecommendation,
    saveExperiment,
    saveWhiteboard,
    getLastTests,
    registerTestResult,
    conceptMap
  };
})();
