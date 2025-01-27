#include "Post.h"
#include "../Utilities/utilities.h"
#include "../Exceptions/NotFoundException.h"
#include "../Exceptions/BadRequestException.h"


Post::Post(){
    this->order = 10;
    this->printing_string = "POST, arguments: [userid] [movieid1] [movieid2] ...";
    this->command_name = "POST";
}


bool Post::Is_Arg_Valid(application* app ,vector<string> args){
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

bool Post::Is_Command_Logic_Valid(application* app ,vector<string> args){

    // check if the user already exists
    unsigned long u = utilities::Covert_To_Unsinged_Long(args.front());
    if (app->Get_data_manager()->Get_User(u) != nullptr) {
        return 0;    // the user already exists
    }

    // command logic is valid
    return 1;

}


string Post::Execute(application* app, vector<string> args){
    locker.lock();

    // validate arguments
    if(!Post::Is_Arg_Valid(app, args)){
        // invalid arguments 
        locker.unlock();
        throw BadRequestException();
    }

    // validate command logic
    if(!Post::Is_Command_Logic_Valid(app, args)){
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

        // add new user 
        set<unsigned long> movies_set (casted_args.begin(),casted_args.end()); // convert the vector to set
        Add::Add_User(user_id, movies_set, app); // add user and his movies to the Users file
    }
    catch (const exception &e) 
    {
        // catch any other type of exception and throw it as it is
        locker.unlock();
        std::exception_ptr exPtr = std::current_exception();
        throw;
    }
    locker.unlock();
    return "201 Created";

}


