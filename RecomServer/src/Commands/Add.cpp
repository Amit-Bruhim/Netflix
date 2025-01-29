#include "Add.h"
#include "../Utilities/utilities.h"


Add::Add(){
    this->order = 1;
    this->printing_string = "add [userid] [movieid1] [movieid2] ...";
    this->command_name = "add";
}


bool Add::Is_Arg_Valid(application* app ,vector<string> args){
    // check there are more then 2 arguments
    if (args.size() < 2){
        return 0;   // not enough arguments
    }

    // validate every argument is of type unsigned long
    for (string s : args){
        if(!utilities::Check_Unsinged_Long(s)){
            return 0;   // not a valid number
        }
    }

    // all arguments are valid
    return 1;
}


bool Add::Add_Movie(unsigned long m, application * app){
    // check if movie doesnt exist in our data manager
    if (app->Get_data_manager()->Get_Movie(m) == nullptr){
            // add the new movie to data manager
            movie *new_movie = new movie(m); 
            app->Get_data_manager()->Add_Movie(new_movie);  
            // write the new movie  
            Data_Persistance *dp = app->Get_Data_Persistance();
            dp->Write_New_Movie(new_movie);

            return 1;   // was able to add new movie
        }

    return 0; // was not able to add new movie
}


bool Add::Add_User(unsigned long u, set<unsigned long> movies, application * app){
    // check if user doesnt exist in our data manager
    if (app->Get_data_manager()->Get_User(u) == nullptr){
            // add the new user to data manager
            user *new_user = new user(u, movies); 
            app->Get_data_manager()->Add_User(new_user);  
            // write the new user  
            Data_Persistance *dp = app->Get_Data_Persistance();
            dp->Write_New_User(new_user);
            return 1;   // was able to add new movie
        }

    return 0; // was not able to add new movie
}


bool Add::Add_Movie_To_User(unsigned long u, unsigned long m, application * app){
    // get pointers to the corresponding user and movie
    user *user_ptr = app->Get_data_manager()->Get_User(u) ;
    movie *movie_ptr = app->Get_data_manager()->Get_Movie(m);
    
    // try to see if the movie already exist in the users movie set
    if (user_ptr->Get_Movies().find(m) != user_ptr->Get_Movies().end()){
        return 0; // movie already exist in user's set
    } 
    else {
        // add movie to user's movies set
        user_ptr->Add_Movie(m);  // add to the user's set of movies
        // write new movie into user's data
        Data_Persistance *dp = app->Get_Data_Persistance();
        dp->Write_New_Movie_To_User(user_ptr, movie_ptr);
        
        return 1; // add movie to user successfuly
    } 

}


string Add::Execute(application* app, vector<string> args){

    // validate arguments
    if(!Is_Arg_Valid(app, args)){
        // invalid arguments 
        return NULL;
    }
    
    // cast the arguments to unsigned long
    vector<unsigned long> casted_args;
    for (string s : args){
        casted_args.push_back(utilities::Covert_To_Unsinged_Long(s));  // cast it to unsigned long
    }

    unsigned long user_id = casted_args.front();    // get user id
    casted_args.erase(casted_args.begin());         // remove user from args, casted_args = movie list now

    // add all movies that doesnt exist
    for (unsigned long movie_id : casted_args){
        Add::Add_Movie(movie_id, app);
    }

    // check if a user exist
    if (app->Get_data_manager()->Get_User(user_id) == nullptr){
        // add user if doesnt exist
        set<unsigned long> movies_set (casted_args.begin(),casted_args.end()); // convert the vector to set
        Add::Add_User(user_id, movies_set, app); // add user and his movies to the Users file
    }
    else {
        // the user exist, just add the new movies watched to the user set & data
        for(unsigned long movie_id : casted_args){
            Add::Add_Movie_To_User(user_id, movie_id, app);
        }
    }

    return NULL;

}


