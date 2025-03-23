// use the functions exported by the service
const movie_service = require('../services/movies');
const mongoose = require('mongoose');

// return movies grouped by categories with status 200, or 404 in case of error

// Return movies grouped by categories
const Get_Movies_By_Categories = async (req, res) => {
    const currentUser = req.headers['user'];

    // Validate the user ID
    if (!mongoose.Types.ObjectId.isValid(currentUser)) {
        console.log(currentUser);
        return res.sendStatus(400); // Bad Request
    }

    try {
        // Call the service to fetch movies grouped by categories
        const movies_by_categories = await movie_service.Get_Movies_By_Categories(currentUser);
        return res.status(200).json(movies_by_categories); // Return the movies as JSON
    } catch (error) {
        return res.sendStatus(404); // Not Found
    }
};


const Create_Movie = async (req, res) => {
    try {
        const new_movie = await movie_service.Create_Movie(req.body);
        return res.status(201).json({ id: new_movie._id }); // Return 201 Created if the movie is saved successfully
    } catch (error) {
        if (error.message === "Movie name already exists") {
            return res.status(404).json({message : "Movie name already exists"});
        }
        
        if (error.message === "Invalid category ID") {
            return res.status(400).json({message : "Invalid category ID"});
        }
  }
};

// Return movie based on input id
const Get_All_Movies = async (req, res) => {

    try {
        // Try to fetch the movie using the service
        const movies = await movie_service.Get_All_Movies();
        return res.status(200).json(movies); // Return the movie if found
    } catch (error) {
        // If the movie is not found, return 404
        return res.sendStatus(500);
    }
};
// Return one rand movie with category promoted
const Get_Rand_Movie = async (req, res) => {
    try {
        // Call the service to get a random movie
        const randomMovie = await movie_service.Get_Rand_Movie();
        if (!randomMovie) {
            return res.status(404).json({ message: "All movies not promoted" });
        }
        return res.status(200).json(randomMovie); 
    } catch (error) {
        console.error("error fetching random movie:", error);
        return res.sendStatus(500);
    }
};

// Return movie based on input id
const Get_Movie = async (req, res) => {
    const movie_id = req.params.id;

    // Validate if the provided id is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(movie_id)) {
        return res.sendStatus(400); // Return 400 Bad Request for invalid ID
    }

    try {
        // Try to fetch the movie using the service
        const movie = await movie_service.Get_Movie_By_Id_For_User(movie_id);
        return res.status(200).json(movie); // Return the movie if found
    } catch (error) {
        // If the movie is not found, return 404
        return res.sendStatus(404);
    }
};
// if the movie exist, delete it.
// else, return 404.
const Delete_Movie = async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.sendStatus(400); // Return 400 Bad Request for invalid ID
    }

    try {
        await movie_service.Get_Movie_By_Id(req.params.id);
        await movie_service.Delete_Movie(req.params.id);
        return res.sendStatus(204); // Return 204 No Content on successful deletion
    } catch (error) {
        return res.sendStatus(404); // Return 404 Not Found if the movie does not exist
    }
};

const Update_Movie = async (req, res) => {
    const movie_id = req.params.id;

    try {
        // Call the service to validate and update the movie
        const updated_movie = await movie_service.Update_Movie(movie_id, req.body);

        // Return the updated movie
        return res.status(200).json(updated_movie);
    } catch (error) {
        if (error.message === "Invalid ID") {
            return res.sendStatus(400); // Bad Request for invalid ID
        }
        if (error.message === "Movie not found") {
            return res.sendStatus(404); // Not Found if movie does not exist
        }
        if (error.message === "Invalid category ID") {
            return res.sendStatus(400); // Bad Request for invalid category IDs
        }
        if (error.message === "Movie name already exists") {
            return res.sendStatus(404); // Not Found if the name is taken
        }
        return res.sendStatus(400); // Bad Request for other invalid data
    }
};



const Search_Movies = async (req, res) => {
    // get the query value we are looking for
    const query_val = req.params.query;
    
    try {
        // Call the service to fetch movies grouped by categories
        const movies_containing_query_val = await movie_service.Search_Movies(query_val);
        console.log(movies_containing_query_val)
        return res.status(200).json(movies_containing_query_val); // Return the movies as JSON
    } catch (error) {
        return res.sendStatus(404); // Not Found
    }

};



// export the functions
module.exports = {
    Create_Movie,
    Get_Movies_By_Categories,
    Get_Movie,
    Delete_Movie,
    Update_Movie,
    Search_Movies,
    Get_All_Movies,
    Get_Rand_Movie
};
