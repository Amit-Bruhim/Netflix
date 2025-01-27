#include "user.h"

// methods
user::user(unsigned long userID)
{
    this->userID = userID;
}

user::user(unsigned long userID, set<unsigned long> movies){
    this->userID = userID;
    this->movies = movies;
}


unsigned long user::Get_User_ID()
{
    return this->userID;
}

set<unsigned long>& user::Get_Movies()
{
    return movies;
}

void user::Add_Movie(unsigned long movieID)
{
    this->movies.insert(movieID);
}

void user::Remove_Movie(unsigned long movieID)
{
        this->movies.erase(movieID);
}

bool user::Has_Watched(unsigned long movieID){
    if(this->movies.find(movieID) == movies.end()){
        return false;
    }
    return true;
}