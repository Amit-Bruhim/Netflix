#include "movie.h"

// methods
movie::movie(unsigned long movieID){
    this->movieID = movieID;
}
   
unsigned long movie::Get_Movie_ID(){
    return this->movieID;
}
