#pragma once

#include "Add.h"
#include "../Utilities/constants.h"

// this class will implement Icommand 
class Patch : public Add{
    
/* fields are inherited from the interface
should have the following fields:
    *   int order
    *   string printing_string
    *   string command_name
    *   application* app
*/

// methods
public:

    // constructor
    Patch();
    
    /*
    functions from Add:
        @ bool Add_Movie(unsigned long m, application * app); 
        @ bool Add_User(unsigned long u, set<unsigned long> movies, application * app); 
        @ bool Add_Movie_To_User(unsigned long u, unsigned long m, application * app); 
    */

    // method that validates that there are enough arguments, and we got a valid user and movies
    virtual bool Is_Arg_Valid(application* app ,vector<string> args) override;
    // checks if the command is logicaly valid
    bool Is_Command_Logic_Valid(application* app ,vector<string> args);
    // method that executes the command
    string Execute(application* app, vector<string> args) override;
    
};