#pragma once

#include "Icommand.h"

class application;

// this class will implement Icommand 
class Add : public Icommand{
    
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
    Add();
    // method that validates that there are enough arguments, and we got a valid user and movies
    virtual bool Is_Arg_Valid(application* app ,vector<string> args);
    // add movies if doesnt exist
    bool Add_Movie(unsigned long m, application * app);
    // add user if doesnt exist
    bool Add_User(unsigned long u, set<unsigned long> movies, application * app);
    // add movie to current user if doesnt exist
    bool Add_Movie_To_User(unsigned long u, unsigned long m, application * app);
    // method that executes the command
    string Execute(application* app, vector<string> args) override;
    
};