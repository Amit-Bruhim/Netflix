#pragma once

#include "../Managers/data_manager.h"

// this interface will handle the saving of the
// data for persistance
class Data_Persistance {

// fields
protected:
    data_manager *manager;

// methods
public:

    // method that loads the data at the beginning
    // of the run
    virtual void Load_Data() = 0;
    // method that create and load all the movies
    virtual void Load_Movies() = 0;
    // method that create and load all the users 
    virtual void Load_Users() = 0;
    // method that write a new user
    virtual void Write_New_User(user *user) = 0;
    // method that write a new movie
    virtual void Write_New_Movie(movie* movie) = 0;
    // method that write a new movie to an existing user
    virtual void Write_New_Movie_To_User(user* user, movie* movie) = 0;
    // Deletes movie from user's movies data
    virtual void Delete_Movie_From_User(user* user, movie* movie_id) = 0;
};