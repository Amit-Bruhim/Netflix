#include "Patch.h"
#include "../Utilities/utilities.h"
#include "../Exceptions/NotFoundException.h"
#include "../Exceptions/BadRequestException.h"


Patch::Patch(){
    this->order = 20;
    this->printing_string = "PATCH, arguments: [userid] [movieid1] [movieid2] ...";
    this->command_name = "PATCH";
}


bool Patch::Is_Arg_Valid(application* app ,vector<string> args){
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


bool Patch::Is_Command_Logic_Valid(application* app ,vector<string> args){

    // check if the user does not exist
    unsigned long u = utilities::Covert_To_Unsinged_Long(args.front());
    if (app->Get_data_manager()->Get_User(u) == nullptr) {
        return 0;    // the user does not exist
    }

    // command logic is valid
    return 1;

}


string Patch::Execute(application* app, vector<string> args){
    locker.lock();

    // validate arguments
    if(!Patch::Is_Arg_Valid(app, args)){
        // invalid arguments 
        locker.unlock();
        throw BadRequestException();
    }

    // validate command logic
    if(!Patch::Is_Command_Logic_Valid(app, args)){
        // invalid arguments 
        locker.unlock();
        throw NotFoundException();
    }
    
    // cast the arguments to unsigned long
    vector<unsigned long> casted_args;
    for (string s : args){
        casted_args.push_back(utilities::Covert_To_Unsinged_Long(s));  // cast it to unsigned long
    }

    unsigned long user_id = casted_args.front();    // get user id
    casted_args.erase(casted_args.begin());         // remove user from args, casted_args = movie list now

    // if was not able to add movies/users throw an error
    try {
        // add all movies that doesnt exist
        for (unsigned long movie_id : casted_args){
            Add::Add_Movie(movie_id, app);
        }

        // add the new movies watched to the user set & data
        for(unsigned long movie_id : casted_args){
            Add::Add_Movie_To_User(user_id, movie_id, app);
        }
    }
    
    catch (const exception &e) 
    {
        locker.unlock();
        // catch any other type of exception and throw it as it is
        std::exception_ptr exPtr = std::current_exception();
        throw;
    }
    locker.unlock();
    
    return "204 No Content";

}


