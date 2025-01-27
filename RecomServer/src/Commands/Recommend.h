#pragma once

#include <string>
#include "../Managers/application.h"
#include "Icommand.h"
#include "../Utilities/constants.h"

using namespace std;

// this interface will contain the methods all the commands
// have to implement
class Recommend : public Icommand{

/* fields are inherited from the interface
should have the following fields:
    *   int order
    *   string printing_string
    *   string command_name
    *   
*/
    ;
    // the printing string will define what to print
    // while printing the command
    ;
    // that string will define the word that executes
    // the command
    ;
    // the app will define all the relavant data about
    // how to read and write, how to save to the files etc.
    ;

public:
    // Private method to find all users who watched the movie
    set<unsigned long> Get_Users_Who_Watched(unsigned long movie_id, unsigned long user_id,application* app);

    // Private method to calculate shared movie counts
    map<unsigned long, int> Calculate_Shared_Movies(user* original_user, set<unsigned long>& users_who_watched,application* app);

    // Private method to rank movies by popularity and return top 10
    vector<unsigned long> Rank_Movies_By_Popularity(map<unsigned long, int>& movie_relevance);
    // Method to calculate recommendations
    vector<unsigned long> Calculate_Recommendations(user* original_user, unsigned long movie_id,application* app);

    // Constructor
    Recommend();

    // Overridden method to execute the command
    string Execute(application* app, vector<string> args) override;
};


   