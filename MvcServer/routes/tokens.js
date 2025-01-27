const express = require('express');
const router = express.Router();
const tokens_controller = require('../controllers/tokens');
//const authenticateUser = require('../middleware/authenticate_user');

// Define POST for the `/api/tokens` endpoint
router.route('/')
//.post(authenticateUser, tokens_controller.Create_Token);
.post(tokens_controller.Create_Token)
.get(tokens_controller.Verify_User);
// Export the router
module.exports = router;

