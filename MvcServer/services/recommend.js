const Movie = require('../models/movies');
const Category = require('../models/categories');
const mongoose = require('mongoose');
const User = require('../models/users');
const appRecommSrv =  require('../app_recomsrv');


const Update_Recommendations = async (userId, movieId) => {
   
    if (!mongoose.Types.ObjectId.isValid(userId)) {
        throw new Error("user id not valid"); 
    }

    if (!mongoose.Types.ObjectId.isValid(movieId)) {
        throw new Error("movie id not valid"); 
    }
    
    const currentUser = await User.findById(userId);
    if (!currentUser) {
        throw new Error("User not found");
    }
    const currentMovie = await Movie.findById(movieId);
    if (!currentUser) {
        throw new Error("Movie not found");
    }

    let msg = "PATCH"
    let m

    if(!currentUser.recomended){
        currentUser.recomended = true;
        await currentUser.save();
        msg= "POST"
    }
    try{
        m = await appRecommSrv.sendMessage(`${msg} ${currentUser.cppId} ${currentMovie.cpp_id}`)
        if(m=="404 Not Found"){
            msg= "POST"
            m = await appRecommSrv.sendMessage(`${msg} ${currentUser.cppId} ${currentMovie.cpp_id}`)}
    }
    catch(error){
        throw new Error(error);
    }

    await User.updateOne(
        { _id: userId }, // Filter
        { $addToSet: { movies: movieId } } // Add to movies array without duplicates
    );
    
    return m // = "204 No Content"
    
}



const Get_Recommendations = async (userId, movieId) => {
    if (!mongoose.Types.ObjectId.isValid(userId)) {
        throw new Error("user id not valid"); 
    }
    if (!mongoose.Types.ObjectId.isValid(movieId)) {
        throw new Error("movie id not valid"); 
    }
    
    const currentUser = await User.findById(userId);
    if (!currentUser) {
        throw new Error("User not found");
    }
    const currentMovie = await Movie.findById(movieId);
    if (!currentUser) {
        throw new Error("Movie not found");
    }

    let msg = "GET"
    try {
        // Send the request to the C++ server and get the raw response
        let cppResponse = await appRecommSrv.sendMessage(`${msg} ${currentUser.cppId} ${currentMovie.cpp_id}`);
        let cppR = cppResponse
        // Split the response into lines and process only the third line (movie IDs)
        const responseLines = cppResponse.split('\n');
        const movieIdsLine = responseLines[2]?.trim(); // Get the third line (movie IDs)
    
        if (!movieIdsLine) {
            return cppR
        }
    
        // Split the movie IDs into an array
        const movieIdsArray = movieIdsLine.split(" ").map(id => parseInt(id, 10)); // Convert to integers
    
        // Fetch movies from MongoDB using the cpp_ids
        const recommendedMovies = await Movie.find({ cpp_id: { $in: movieIdsArray } });
    
            // Remove 'video' field from each movie object
            const sanitizedMovies = recommendedMovies.map(movie => {
                const { video, ...rest } = movie.toObject();
                return rest;
            });
            return sanitizedMovies; 
    } catch (err) {
        // Log the error and throw it back to the caller
        console.error("Error handling recommendations:", err);
        throw new Error(err);
    }
    

    
    
}

module.exports = {
    Update_Recommendations,
    Get_Recommendations,
}