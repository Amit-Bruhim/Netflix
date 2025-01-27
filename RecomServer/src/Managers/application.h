#pragma once

#include "../IO/IO.h"
#include "../Data_Persistance/Data_Persistance.h"
#include "../Commands/Icommand.h"
#include "../Exceptions/BadRequestException.h"
#include "../Exceptions/NotFoundException.h"
#include "data_manager.h"
#include <string>
#include <map>
#include "../Exceptions/ConnectionClosedException.h"
#include <stdexcept>

static string undifined_command = "400 Bad Request\n";

class Icommand; // Forward Declarations

using namespace std;

// this class will manage all the application
class application{
// members
private:
    // that member will define how to save the data
    Data_Persistance* data_persistance;
    // will hold all the data
    data_manager* manager;
    // map that match between the command and it's string
    map<string, Icommand*> commands;

// methods
public:
    // constructor
    application(Data_Persistance* data_persistance, data_manager* manager);
    // method that add new command to the map
    void Add_Command(Icommand* new_command);
    // method that initializes the application: 
    // load the data, preparing the commands, etc.
    void Initialize();
    // mathod that handle command the app
    string Handle_Command(string request);
    // getter for data persistance
    Data_Persistance* Get_Data_Persistance();
    // getter for data manager
    data_manager* Get_data_manager();
    // getter for commands map
    map<string, Icommand*> Get_Commands();
    // create all the commands and add to the commands map
    void Load_Commands();
};