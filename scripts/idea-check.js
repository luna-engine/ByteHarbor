const { generateIdea } = require('../src/generator');

const idea = generateIdea();
const requiredKeys = ['title', 'description', 'stack', 'leaning', 'prompt', 'nextSteps'];
const missing = requiredKeys.filter((key) => !idea[key]);

if (missing.length) {
  throw new Error(`Idea generator missing keys: ${missing.join(', ')}`);
}

if (!Array.isArray(idea.nextSteps) || idea.nextSteps.length < 1) {
  throw new Error('Idea nextSteps should have at least one entry');
}

console.log('Idea check passed.');
