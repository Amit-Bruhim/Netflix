// use route from express
const express = require('express');
var router = express.Router()
const {authenticate_user, admin_required} = require('../middleware/authenticate_user');

// use the controller to decide which function to activate
const category_controller = require('../controllers/categories');

// define GET, POST on the main path
router.route('/')
    .get(authenticate_user, category_controller.Get_Categories)
    .post(admin_required, category_controller.Create_Category);
    
// define GET, PATCH, DELETE on the main path    
router.route('/:id')
    .get(authenticate_user, category_controller.Get_Category)
    .patch(admin_required, category_controller.Update_Category)
    .delete(admin_required, category_controller.Delete_Category);

// export the router
module.exports = router;