const express = require('express');
const router = express.Router();
const movie_controller = require('../controllers/movies');
const recommend_controller = require('../controllers/recommend');
const {authenticate_user, admin_required} = require('../middleware/authenticate_user');


// Define GET and POST for the `/api/movies` endpoint
router.route('/')
    .get(authenticate_user, movie_controller.Get_Movies_By_Categories)
    .post(admin_required, movie_controller.Create_Movie);

router.route('/getAll')
    .get(authenticate_user, movie_controller.Get_All_Movies)

    
router.route('/getRandMovie')
    .get(authenticate_user, movie_controller.Get_Rand_Movie)

router.route('/search/:query')
    .get(authenticate_user, movie_controller.Search_Movies)

// Add the recommendation-related routes
router.route('/:id/recommend')
    .post(authenticate_user, recommend_controller.Update_Contain_Movie)
    .get(authenticate_user, recommend_controller.Get_Recommendations);

router.route('/:id')
    .get(authenticate_user, movie_controller.Get_Movie)
    .put(admin_required, movie_controller.Update_Movie)
    .delete(admin_required, movie_controller.Delete_Movie);


// Export the router
module.exports = router;
