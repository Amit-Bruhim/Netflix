const express = require('express');
const router = express.Router();
const user_controller = require('../controllers/users');

// Define POST for the `/api/users` endpoint
router.route('/')
    .post(user_controller.Create_User);

// Define GET for the `/api/users/:id` endpoint
router.route('/:id')
    .get(user_controller.Get_User);

// Export the router
module.exports = router;
