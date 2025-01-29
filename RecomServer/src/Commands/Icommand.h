#pragma once

#include <string>
#include <vector>
#include "../Managers/application.h"

class application; // Forward Declarations

using namespace std;

// this interface will contain the methods all the commands
// have to implement
class Icommand{
    
// members
protected:
    // that member will define the order of the command
    // while printing all the commands
    int order;
    // the printing string will define what to print
    // while printing the command
    string printing_string;
    // that string will define the word that executes
    // the command
    string command_name;

// methods
public:

    // getters:
    // method that gets the order
    int Get_Order(){
        return this->order;
    }
    // method that gets the printing string
    string Get_Printing_String(){
        return this->printing_string;
    }
    // method that gets the command string
    string Get_Command_Name(){
        return this->command_name;
    }
    // method that executes the command
    virtual string Execute(application* app, vector<string> args) = 0;

};