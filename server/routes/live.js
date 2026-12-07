const { handleLive } = require('../live');
const { getAuthenticatedUser } = require('./auth');

/** /api/live/:action — see server/live.js */
module.exports.handleLiveRoute = (req, res, action) => handleLive(req, res, action, getAuthenticatedUser(req));
