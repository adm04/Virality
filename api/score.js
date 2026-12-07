/** Vercel Serverless Function: /api/score */
const { handleAI } = require('../server/routes/ai');
module.exports = (req, res) => handleAI(req, res, 'score-hook');
