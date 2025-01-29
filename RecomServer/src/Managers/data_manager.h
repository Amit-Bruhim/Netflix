#pragma once

#include "../Basic_Classes/user.h"
#include <map>

using namespace std;

// this class will hold pointers to all the data
class data_manager
{
    // members:
private:
    // map that saves the users: map[userID] = *user
    map<unsigned long, user *> users;
    // map that saves the movies: map[movieID] = *movie
    map<unsigned long, movie *> movies;

    // methods:
public:
    // constructor
    data_manager();

    // getters:

    // method that gets user by userID, return null if doesnt exist
    user *Get_User(unsigned long userID);
    // method that gets movie by movieID, return null if doesnt exist
    movie *Get_Movie(unsigned long movieID);
    // method that gets all the users
    map<unsigned long, user *> Get_Users();
    // method that gets all the movies
    map<unsigned long, movie *> Get_Movies();

    // adders:

    // method that adds new user
    void Add_User(user* user);
    // method that adds new movie
    void Add_Movie(movie* movie);

    // booleans

    // check if a user is exist
    bool Is_User_Exist(unsigned long userID);
    // check if a movie is exist
    bool Is_Movie_Exist(unsigned long movieID);

};