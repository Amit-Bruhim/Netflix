#include "Delete.h"
#include "../Utilities/utilities.h"
#include "../IO/console.h"
#include <map>
#include <set>
#include <vector>
#include <iostream>
#include <algorithm>
#include "../Exceptions/BadRequestException.h"
#include "../Exceptions/NotFoundException.h"
#include "../Basic_Classes/user.h"
#include "../Data_Persistance/Data_Persistance.h"

class application;

using namespace std;

// Constructor for Delete
Delete::Delete() {
    this->printing_string = "DELETE, arguments: [userid] [movieid1] [movieid2] ...";
    this->command_name = "DELETE";
    this->order = 4;
}

string Delete::Execute(application* app, vector<string> args) {
    locker.lock();
    // Validate number of arguments
    if (args.size() < 2) {
        locker.unlock();
        throw BadRequestException(); // If less than 2 arguments, throw BadRequest
        
    }

    // Extract user ID and validate its existence
    if(!utilities::Check_Unsinged_Long(args[0])){
        locker.unlock();

        throw BadRequestException();
    }
    unsigned long user_id = utilities::Covert_To_Unsinged_Long(args[0]);
    user* target_user = app->Get_data_manager()->Get_User(user_id);
    if (!target_user) {

        locker.unlock();
        throw NotFoundException(); // If user doesn't exist, throw NotFound
    }

    // Validate movie IDs and check their existence in the user's watched movies
    for (int i = 1; i < args.size(); i++) {
        unsigned long movie_id = utilities::Covert_To_Unsinged_Long(args[i]);
            if(!utilities::Check_Unsinged_Long(args[i])){
            locker.unlock();
            throw BadRequestException();
    }
        if (!target_user->Get_Movies().count(movie_id)) {
            locker.unlock();
            throw NotFoundException(); // If movie doesn't exist in the user's watched list, throw NotFound
        }
    }

    // Remove movies from the user's watched list
    for (int i = 1; i < args.size(); i++) {
        unsigned long movie_id = utilities::Covert_To_Unsinged_Long(args[i]);
        target_user->Remove_Movie(movie_id);
    
        Data_Persistance* data= app->Get_Data_Persistance();
        data_manager *manager= app->Get_data_manager();

        data->Delete_Movie_From_User (target_user, manager->Get_Movie(movie_id));

    }

    // Return response indicating successful deletion
    locker.unlock();
    string response = "204 No Content"; // HTTP-style response code
    return response;
}