const express = require('express');
const router = express.Router();
const user_controller = require('../controllers/users');
const {authenticate_user, admin_required} = require('../middleware/authenticate_user');

// Define POST for the `/api/users` endpoint
router.route('/')
    .post(user_controller.Create_User);

// Define GET for the `/api/users/:id` endpoint
router.route('/:id')
    .get(authenticate_user, user_controller.Get_User);

// Export the router
module.exports = router;
