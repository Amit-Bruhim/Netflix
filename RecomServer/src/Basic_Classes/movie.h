#pragma once


// this class describes the object movie
class movie{
    // members
    private:
    unsigned long movieID;

    // methods
    public:
    // constructor
    movie(unsigned long movieID);
    // method that return the movie id
    unsigned long Get_Movie_ID(); 
};

