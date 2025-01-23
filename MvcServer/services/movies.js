const Movie = require('../models/movies');
const Category = require('../models/categories');
const mongoose = require('mongoose');
const User = require('../models/users'); 
const appRecommSrv =  require('../app_recomsrv');
const { write64File } = require('../util/util')


//return all the relevant movies
const Get_Movies_By_Categories = async (currentUserId) => {
    // Check if the user exists
    const currentUser = await User.findById(currentUserId);
    if (!currentUser) {
        throw new Error("User not found");
    }

    const movies_by_categories = [];

    // Fetch all promoted categories
    const categories = await Category.find({ promoted: true });

    for (const category of categories) {
        // Fetch movies that the user has not watched
        const unwatchedMovies = await Movie.aggregate([
            { $match: { _id: { $in: category.movies, $nin: currentUser.movies } } },
            { $sample: { size: 20 } }, // Randomly pick up to 20 movies
        ]);

        movies_by_categories.push(...unwatchedMovies);
    }

    // Add the category for watched movies
    if (currentUser.movies.length > 0) {
        const watchedMovies = await Movie.find({ _id: { $in: currentUser.movies } })
            .sort({ last_watched: -1 }) // Sort by most recently watched
            .limit(20);

        movies_by_categories.push(...watchedMovies);
    }

    return movies_by_categories; // Return all movies in a flat list
};

//add movie
const Create_Movie = async (data) => {
    try {
        // Check if the movie name already exists
        const existing_movie = await Movie.findOne({ name: data.name });
        if (existing_movie) {
            throw new Error("Movie name already exists");
        }


        // Validate that all category IDs are valid MongoDB ObjectIds
        if (data.categories && data.categories.length > 0) {
            const invalidCategories = data.categories.filter(cat => !mongoose.Types.ObjectId.isValid(cat));
            if (invalidCategories.length > 0) {
                throw new Error("Invalid category ID");
            }

            // Check if all category IDs exist in the database
            const existingCategories = await Category.find({ _id: { $in: data.categories } }).select('_id');
            const existingCategoryIds = existingCategories.map(cat => cat._id.toString());
            const notFoundCategories = data.categories.filter(cat => !existingCategoryIds.includes(cat.toString()));
            if (notFoundCategories.length > 0) {
                throw new Error("Invalid category ID");
            }
        }

        // Create and save the new movie

        const new_movie = new Movie(data);
        var path
        if(new_movie.display){
            path = write64File("movies_display", new_movie.name, new_movie.display, "png")
        }
        var path_for_video
        if(new_movie.display){
            path_for_video = write64File("movies_files", new_movie.name, new_movie.display, "mp4")
        }
        new_movie.display=path
        new_movie.video=path_for_video
        console.log(path_for_video)

        const saved_movie = await new_movie.save();

        // Add the movie to each category it belongs to
        await Category.updateMany(
            { _id: { $in: data.categories } },
            { $push: { movies: saved_movie._id } }
        );
        return saved_movie;
    } catch (error) {
        console.log("44444444")
        console.log(error)
        throw error; // Re-throw the error to the controller
    }
};

//return the user for the client(with no password)
const Get_Movie_By_Id_For_User = async (id) => {
    // Find the movie by ID.select('-_id')
    const movie = await Movie.findById(id);
    if (!movie) {
        throw new Error("Movie not found"); // Throw an error if the movie does not exist
    }
    return movie; // Return the movie if found
};

//return the movie by id, the fill object from mongo
const Get_Movie_By_Id = async (id) => {
    // Find the movie by ID.select('-_id')
    const movie = await Movie.findById(id);
    if (!movie) {
        throw new Error("Movie not found"); // Throw an error if the movie does not exist
    }
    return movie; // Return the movie if found
};

// function that delete movie
// function that delete movie
const Delete_Movie = async (id) => {
    try {
        const existing_movie = await Get_Movie_By_Id(id);
                // Find all users who have watched this movie
                const usersWithMovie = await User.find({ movies: id });
                
                // Delete the movie from all users' movie lists and send a message for each user
                for (const user of usersWithMovie) {
                    const msg = "DELETE";
                    await appRecommSrv.sendMessage(`${msg} ${user.cppId} ${existing_movie.cpp_id}`);
                }
        
        // update mongo
        await User.updateMany(
            {movies:id},
            {$pull:{movies:id}}
        );
        //delete the movie from all categorys
        await Category.updateMany(
            {movies:id},
            {$pull:{movies:id}}
        );
        await existing_movie.deleteOne();
        return;
    } catch (error) {
        throw new Error("Movie not found");
    }
};


// Check if a name is already taken (excluding the current movie)
const Is_Name_Taken = async (name, exclude_id) => {
    const movie = await Movie.findOne({ name, _id: { $ne: exclude_id } });
    return !!movie; // Return true if the name is taken
};

const ValidateCategories = async (categories) => {
    if (!categories || categories.length === 0) return;

    // Check if all categories are valid ObjectIds
    const invalidCategories = categories.filter(cat => !mongoose.Types.ObjectId.isValid(cat));
    if (invalidCategories.length > 0) {
        throw new Error("Invalid category ID");
    }

    // Check if all category IDs exist in the database
    const existingCategories = await Category.find({ _id: { $in: categories } }).select('_id');
    const existingCategoryIds = existingCategories.map(cat => cat._id.toString());
    const notFoundCategories = categories.filter(cat => !existingCategoryIds.includes(cat.toString()));
    if (notFoundCategories.length > 0) {
        throw new Error("Invalid category ID");
    }
};


const Update_Movie = async (id, data) => {
    try {
        // Validate categories using the helper function
        await ValidateCategories(data.categories);

        // Remove the movie from all current categories
        await Category.updateMany({ movies: id }, { $pull: { movies: id } });

        // Update the movie with the new data
        const updated_movie = await Movie.findByIdAndUpdate(
            id,
            data,
            { new: true, runValidators: true }
        );
        var path
        if(new_movie.display){
            path = write64File("movies_display", new_movie.name, new_movie.display, "png")
        }
        var path_for_video
        if(new_movie.display){
            path_for_video = write64File("movies_files", new_movie.name, new_movie.display, "mp4")
        }
        updated_movie.display=path
        updated_movie.video=path_for_video

        // Add the movie to the new categories
        await Category.updateMany({ _id: { $in: data.categories } }, { $push: { movies: id } });

        return updated_movie;
    } catch (error) {
        throw error; // Re-throw the error to the controller
    }
};

const Get_All_Movies = async()=>{
    const movies = await Movie.find({}).sort({"name":1});
    return movies;

;}


const Search_Movies = async (query_val) => {
    try {
        const regex = new RegExp(query_val, 'i'); // Case-insensitive search

        // Use aggregation to join categories and search for the query
        const results = await Movie.aggregate([
            {
                $lookup: {
                    from: 'categories', // The name of the "categories" collection
                    localField: 'categories', // Field in the `movies` collection
                    foreignField: '_id', // Field in the `categories` collection
                    as: 'category_info' // Name of the new field to store joined data
                }
            },
            {
                $match: {
                    $or: [
                        { name: { $regex: regex } },
                        { $expr: { $regexMatch: { input: { $toString: "$year" }, regex } } },  // Convert Number to String for regex
                        { $expr: { $regexMatch: { input: { $toString: "$minutes" }, regex } } }, // Convert Number to String for regex
                        //{ year: { $regex: regex } },
                        //{ minutes: { $regex: regex } },
                        { 'category_info.name': { $regex: regex } }, // Search in category names
                        { actors: { $regex: regex } },
                        { description: { $regex: regex } }
                    ]
                }
            },
            {
                $project: {
                    category_info: 0  // Exclude the 'category_info' field from the results
                }
            }
        ]);

        return results;

    } catch (error) {
        throw error;
    }
};


module.exports = {
    Get_Movies_By_Categories,
    Create_Movie,
    Get_Movie_By_Id,
    Delete_Movie,
    Get_Movie_By_Id_For_User,
    Update_Movie,
    Is_Name_Taken,
    Search_Movies,
    Get_All_Movies
};