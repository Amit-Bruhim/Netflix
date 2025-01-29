const Movie = require('../models/movies');
const Category = require('../models/categories');
const mongoose = require('mongoose');
const User = require('../models/users'); 
const appRecommSrv =  require('../app_recomsrv');
const { write64File, deleteMovieVideo, deleteMovieImage  } = require('../util/util');
const categories = require('../models/categories');


const Get_Movies_By_Categories = async (currentUserId) => {
    const currentUser = await User.findById(currentUserId);
    if (!currentUser) {
        throw new Error("User not found");
    }
    const movies_by_categories = [];
    if (currentUser.movies.length > 0) {
        const watchedMovies = await Movie.find({ _id: { $in: currentUser.movies } })
            .sort({ last_watched: -1 })
            .limit(20);
        movies_by_categories.push({
            cat_name: "Keep Watching",
            movies: watchedMovies
        });
    }
    const categories = await Category.find({ promoted: true });
    for (const category of categories) {
        const unwatchedMovies = await Movie.aggregate([
            { $match: { _id: { $in: category.movies, $nin: currentUser.movies } } },
            { $sample: { size: 20 } }
        ]);
        movies_by_categories.push({
            cat_name: category.name,
            movies: unwatchedMovies
        });
    }
    return movies_by_categories
};

const Create_Movie = async (data) => {
    try {
        // Check if the movie name already exists
        const existing_movie = await Movie.findOne({ name: data.name });
        if (existing_movie) {
            throw new Error("Movie name already exists");
        }

        // Validate category IDs
        if (data.categories && data.categories.length > 0) {
            const invalidCategories = data.categories.filter(cat => !mongoose.Types.ObjectId.isValid(cat));
            if (invalidCategories.length > 0) {
                throw new Error("Invalid category ID(s)");
            }

            const existingCategories = await Category.find({ _id: { $in: data.categories } }).select('_id');
            const existingCategoryIds = existingCategories.map(cat => cat._id.toString());
            const notFoundCategories = data.categories.filter(cat => !existingCategoryIds.includes(cat.toString()));
            if (notFoundCategories.length > 0) {
                throw new Error("Invalid category ID(s)");
            }
        }

        // Sanitize _id
        const { _id, ...movieData } = data;
        var Ndisplay, Nvideo

        // Create and save the new movie
        const new_movie = new Movie(movieData);
        if (data.display) {
            Ndisplay = write64File("movies_display", data.name, data.display, "png");
        }
        if (data.video) {
            Nvideo = write64File("movie_files", data.name, data.video, "mp4");
        }
        new_movie.display=Ndisplay
        new_movie.video=Nvideo

        const saved_movie = await new_movie.save();

        // Update categories with the new movie
        await Category.updateMany(
            { _id: { $in: movieData.categories } },
            { $push: { movies: saved_movie._id } }
        );

        return saved_movie;
    } catch (error) {
        console.error("Error in Create_Movie:", error);
        throw error;
    }
};


//return the user for the client(with no password)
const Get_Movie_By_Id_For_User = async (id) => {
    // Find the movie by ID.select('-_id')
    const movie = await Movie.findById(id).populate({path:"categories", select:"name"});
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
        // Validate categories
        if (data.categories && data.categories.length > 0) {
            await ValidateCategories(data.categories);
        }

        const movieForLater = await Movie.findById(id)
        var videoB,displayB

        try{
            videoB=movieForLater.video
            displayB=movieForLater.display
        }
        catch{

        }


        // Remove the movie from all categories
        await Category.updateMany({ movies: id }, { $pull: { movies: id } });
        var newPath
        var newVideoPath
        // Handle file updates
        if (data.display) {
            deleteMovieImage(id)
             newPath = write64File("movies_display", data.name , data.display, "png");
            data.display = newPath;
        }

        if (data.video) {
            deleteMovieVideo(id)
             newVideoPath = write64File("movie_files", data.name, data.video, "mp4");
            data.video = newVideoPath;
        }

        // Update the movie with the new data
        const updated_movie = await Movie.findByIdAndUpdate(
            id,
            data,
            { new: true, runValidators: true }
        );
        
        updated_movie.display=newPath
        updated_movie.video=newVideoPath
        if(!newPath){
            updated_movie.display=displayB
        }
        if(!newVideoPath){
            updated_movie.video=videoB
        }
        console.log("newpath is ", newPath," new video is ",newVideoPath)

        if (!updated_movie) {
            throw new Error("Movie not found");
        }

        // Add the movie to the new categories
        if (data.categories && data.categories.length > 0) {
            await Category.updateMany(
                { _id: { $in: data.categories } },
                { $push: { movies: id } }
            );
        }
        await updated_movie.save()
        return updated_movie;
    } catch (error) {
        console.error("Error in Update_Movie:", error);
        throw error;
    }
};

const Get_All_Movies = async()=>{
    const movies = await Movie.find({}).sort({"name":1});
    return movies;

;}

const Get_Rand_Movie = async () => {
    try {
        const movies = await Movie.find({}).populate("categories");
        if (!movies || movies.length === 0) {
            return null;
        }
        const promotedMovies = movies.filter(movie => 
            movie.categories.some(category => category.promoted === true)
        );
        if (promotedMovies.length === 0) {
            return null;
        }
        const randomIndex = Math.floor(Math.random() * promotedMovies.length);
        return Get_Movie_By_Id(promotedMovies[randomIndex]._id);
    } catch (error) {
        console.error("Error fetching random promoted movie:", error);
        throw error;
    }
};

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
                    _id:1,
                    name:1,
                    year:1,
                    minutes:1,
                    actors:1,
                    display:1,
                    description:1,
                    "category_info.name": 1  // Exclude the 'category_info' field from the results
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
    Get_All_Movies,
    Get_Rand_Movie
};