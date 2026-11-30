const assert = require('assert');
const { assessReadiness } = require('../src/index');

console.log('Running tests for fundraising readiness...');

const mockProject = {
  hasPitchDeck: true,
  hasTokenomics: true,
  hasTraction: false,
  teamSize: 3
};

const result = assessReadiness(mockProject);
assert.strictEqual(result.score, 70);
assert.strictEqual(result.readyForFundraising, true);

console.log('All tests passed successfully!');