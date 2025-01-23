const express = require('express');
const router = express.Router();
const user_controller = require('../controllers/users');
const authentication = require('../middleware/authenticate_user');

// Define POST for the `/api/users` endpoint
router.route('/')
    .post(user_controller.Create_User);

// Define GET for the `/api/users/:id` endpoint
router.route('/:id')
    .get(authentication, user_controller.Get_User);

// Define GET for the `/api/users/:id` endpoint
router.route('/username/:username')
    .get(authentication, user_controller.Get_User_By_Username);

// Export the router
module.exports = router;
