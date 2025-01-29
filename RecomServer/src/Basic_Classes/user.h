#pragma once


#include "movie.h"
#include <map>
#include <list>
#include <set>

using namespace std;


// this class describes the object user
class user{
    // members
    private:

    unsigned long userID;
    // set that holds the movies the user watched
    set<unsigned long> movies;

    // methods
    public:
    // constructor
    user(unsigned long userID);
    // another constructor
    user(unsigned long userID, set<unsigned long> movies);
    // method that return the user id
    unsigned long Get_User_ID();
    // method that return list of all the movies the user watched
    set<unsigned long>& Get_Movies();  
    // add movie to the list of movies the user watched
    void Add_Movie(unsigned long movieID);
    // check if the user watched the movie
    bool Has_Watched(unsigned long movieID);
    //delete movie from user
    void Remove_Movie(unsigned long movieID);
};


