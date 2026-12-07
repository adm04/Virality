/** Vercel Serverless Function: /api/live/:action */
const { handleLiveRoute } = require('../server/routes/live');

module.exports = (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const action = url.searchParams.get('action') || url.pathname.replace(/^\/api\/live\/?/, '');
  return handleLiveRoute(req, res, action);
};
