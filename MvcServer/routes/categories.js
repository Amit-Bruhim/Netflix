// use route from express
const express = require('express');
var router = express.Router()

// use the controller to decide which function to activate
const category_controller = require('../controllers/categories');

// define GET, POST on the main path
router.route('/')
    .get(category_controller.Get_Categories)
    .post(category_controller.Create_Category);
    
// define GET, PATCH, DELETE on the main path    
router.route('/:id')
    .get(category_controller.Get_Category)
    .patch(category_controller.Update_Category)
    .delete(category_controller.Delete_Category);

// export the router
module.exports = router;