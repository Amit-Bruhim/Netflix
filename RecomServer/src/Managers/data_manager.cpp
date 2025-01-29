#include "data_manager.h"
#include <stdexcept>

// methods
data_manager::data_manager() {}

user *data_manager::Get_User(unsigned long userID)
{
    try {
        // Use at() to safely access the map
        return this->users.at(userID);  // return the value if matching key exist 
    } 
    catch (const out_of_range& e) {
        return nullptr;  // Return nullptr if the key is not found
    }

}

movie *data_manager::Get_Movie(unsigned long movieID)
{
    try {
        // Use at() to safely access the map
        return this->movies.at(movieID);  // return the value if matching key exist 
    } 
    catch (const out_of_range& e) {
        return nullptr;  // Return nullptr if the key is not found
    }
}

map<unsigned long, user *> data_manager::Get_Users()
{
    return this->users;
}

map<unsigned long, movie *> data_manager::Get_Movies()
{
    return this->movies;
}

void data_manager::Add_User(user *user)
{
    unsigned long userID = user->Get_User_ID();
    this->users[userID] = user;
}

void data_manager::Add_Movie(movie *movie)
{
    unsigned long movieID = movie->Get_Movie_ID();
    this->movies[movieID] = movie;
}

bool data_manager::Is_User_Exist(unsigned long userID){
    if (this->users.count(userID) > 0){
        return true;
    }
    return false;
}

bool data_manager::Is_Movie_Exist(unsigned long movieID){
    if (this->movies.count(movieID) > 0){
        return true;
    }
    return false;
}

