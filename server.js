const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the public directory
app.use(express.static('public'));
app.use(bodyParser.json());

/**
 * Compute a dimension score as a percentage.
 * Each answer is expected to be a number from 1 (lowest maturity) to 4 (highest maturity).
 * For three questions per dimension, the minimum sum is 3 and maximum sum is 12.
 * We map 3 → 0% and 12 → 100%.
 * @param {number[]} answers
 */
function computeDimensionScore(answers) {
  if (!Array.isArray(answers) || answers.length === 0) return 0;
  const total = answers.reduce((acc, val) => acc + Number(val), 0);
  const min = 3;
  const max = 12;
  const normalized = Math.max(min, Math.min(total, max));
  return ((normalized - min) / (max - min)) * 100;
}

/**
 * Determine the maturity quadrant based on overall score.
 * @param {number} score
 */
function determineQuadrant(score) {
  if (score < 25) return 'Basic';
  if (score < 50) return 'Developing';
  if (score < 75) return 'Integrated';
  return 'Optimized';
}

/**
 * Stub for LLM analysis.
 * In a real implementation, this would call an LLM API and return a summary and recommendations.
 * Here we return a generic message based on the quadrant.
 * @param {string} quadrant
 */
function generateLLMRecommendations(quadrant) {
  switch (quadrant) {
    case 'Basic':
      return 'Your supply chain is at a foundational level. Focus on defining a digital strategy, standardising processes and consolidating data sources.';
    case 'Developing':
      return 'Your supply chain is developing. Invest in integrated planning, adopt predictive analytics and explore automation pilots.';
    case 'Integrated':
      return 'Your supply chain is integrated. Enhance real‑time data sharing, scale robotics and foster cross‑ecosystem collaboration.';
    case 'Optimized':
      return 'Your supply chain is optimised. Continue innovating with AI‑driven decision making and participate in supply‑chain‑as‑a‑service models.';
    default:
      return '';
  }
}

// Assessment endpoint
app.post('/api/assess', (req, res) => {
  try {
    const { name, email, answers, freeText } = req.body;
    // Basic validation
    if (!name || !email || !answers) {
      return res.status(400).json({ error: 'Missing required fields.' });
    }
    // Compute scores per dimension
    const dimensions = {
      strategy: computeDimensionScore(answers.strategy || []),
      process: computeDimensionScore(answers.process || []),
      data: computeDimensionScore(answers.data || []),
      tech: computeDimensionScore(answers.tech || []),
      workforce: computeDimensionScore(answers.workforce || []),
    };
    // Overall maturity index
    const allScores = Object.values(dimensions);
    const overall = allScores.reduce((acc, val) => acc + val, 0) / allScores.length;
    const quadrant = determineQuadrant(overall);
    const recommendations = generateLLMRecommendations(quadrant);
    // Respond with assessment result
    res.json({
      name,
      email,
      dimensions,
      overall,
      quadrant,
      recommendations,
      // In a real system, freeText would be fed into the LLM; here we include it for completeness
      narrative: freeText || '',
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});