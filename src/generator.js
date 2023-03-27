const path = require('path');
const catalog = require('../data/catalog');

const pickOne = (array) => array[Math.floor(Math.random() * array.length)];

const makeTitle = (domain, lean) => {
  const base = `${domain.type.toUpperCase()} ${domain.name}`;
  return lean === 'web3' ? `Ledger Echo ${base}` : `Field Notes ${base}`;
};

const generateIdea = (options = {}) => {
  const domain = pickOne(catalog.domains);
  const stack = pickOne(catalog.stacks);
  const twist = pickOne(catalog.twists);
  const leaning = options.leaning || pickOne(catalog.leanings);
  const prompt = pickOne(catalog.prompts);

  const title = makeTitle(domain, leaning);
  const description = `Flesh out a ${domain.type} around ${domain.name}, focus on ${twist}. Build it with ${stack} and keep tooling light enough for solo late-night demos.`;
  const nextSteps = [
    `Outline the first two screens or entry points with pencil and paper, then share a photo of the sketch.`,
    `Write the README opening paragraph and the one sentence that explains why it matters.`,
    `Ship a barebones prototype and log what worked in a single Markdown file.`
  ];

  return {
    title,
    description,
    stack,
    leaning,
    twist,
    prompt,
    nextSteps,
    meta: {
      catalogPath: path.relative(process.cwd(), path.join(__dirname, '..', 'data', 'catalog.js'))
    }
  };
};

const describeIdea = (idea) => {
  const lines = [
    `Title: ${idea.title}`,
    `Leaning: ${idea.leaning}`,
    `Stack: ${idea.stack}`,
    `Description: ${idea.description}`,
    `Twist: ${idea.twist}`,
    `Prompt: ${idea.prompt}`,
    'Next Steps:'
  ];
  idea.nextSteps.forEach((step, index) => {
    lines.push(`${index + 1}. ${step}`);
  });
  return lines.join('\n');
};

module.exports = {
  generateIdea,
  describeIdea
};
