const Movie = require('../models/movies');
const recommend = require('../services/recommend');


async function Update_Contain_Movie(req, res){
    
    const currentUser = req.headers['user'];
    let currentMovie = req.params.id

    try{
        let m  = await recommend.Update_Recommendations(currentUser, currentMovie)
        if (m == "201 Created") {
            m="204 No Content"
            
        }
        return res.status(200).send(m)
    }
    catch(error){
        console.log(error);
        if (error.message === "user id not valid")
            return res.sendStatus(400);
        if (error.message === "movie id not valid")
            return res.sendStatus(400);
        if (error.message === "User not found")
            return res.sendStatus(404);
        if (error.message === "Movie not found")
            return res.sendStatus(404);
        return res.status(400).send(error);
    }
   
}


async function Get_Recommendations(req, res){
    
    const currentUser = req.headers['user'];
    let currentMovie = req.params.id
    try{
        let recommendedMovies = await recommend.Get_Recommendations(currentUser, currentMovie)
        return res.status(201).json(recommendedMovies)
    }
    catch(error){
        if (error.message === "user id not valid")
            return res.sendStatus(400);
        if (error.message === "movie id not valid")
            return res.sendStatus(400);
        if (error.message === "User not found")
            return res.sendStatus(404);
        if (error.message === "Movie not found")
            return res.sendStatus(404);
        return res.status(400).send(error);
    }
   
}

module.exports = {
    Update_Contain_Movie,
    Get_Recommendations,
}