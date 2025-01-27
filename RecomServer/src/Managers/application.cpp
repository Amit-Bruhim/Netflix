#include "application.h"
#include "../Utilities/utilities.h"
#include <vector>
#include "../Commands/Post.h"
#include "../Commands/Patch.h"
#include "../Commands/Recommend.h"
#include "../Commands/Delete.h"
#include "../Commands/Help.h"
#include <iostream>


application::application(Data_Persistance *data_persistance, data_manager *manager)
{
    this->data_persistance = data_persistance;
    this->manager = manager;
}

void application::Add_Command(Icommand *new_command)
{
    string command_name = new_command->Get_Command_Name();
    this->commands[command_name] = new_command;
}

string application::Handle_Command(string request)
{
    // check if the command is enpty or contains tabs
    if (request.empty() || request.find('\t') != string::npos)
    {

        throw BadRequestException();
    }

    // parse the string into the command and the args
    vector<string> user_input_parsed = utilities::Parse_String(request);
    if(user_input_parsed.size()==0){
        throw BadRequestException();
    }
    string command = user_input_parsed.front();
    user_input_parsed.erase(user_input_parsed.begin());

    string response;

    // try to execute the command
    try
    {
        response = this->commands.at(command)->Execute(this, user_input_parsed);
    }
    // handle exceptions
    catch (const out_of_range &e)
    {
        throw BadRequestException();
    }
    catch (const exception &e) 
    {

        // catch any other type of exception and throw it as it is
        std::exception_ptr exPtr = std::current_exception();
        throw;
    }

    // return the response
    return response;
}

void application::Initialize()
{
    // load the data from the files
    this->data_persistance->Load_Data();

    // create the commands

    application::Load_Commands();
}

Data_Persistance *application::Get_Data_Persistance()
{
    return this->data_persistance;
}

data_manager *application::Get_data_manager()
{
    return this->manager;
}

map<string, Icommand *> application::Get_Commands()
{
    return this->commands;
}


void application::Load_Commands(){
    
    // Icommand *add = new Add();
    // Add_Command(add);

    Icommand *post = new Post();
    Add_Command(post);

    Icommand *patch = new Patch();
    Add_Command(patch);

    Icommand *del = new Delete();
    Add_Command(del);

    Icommand *reccomend = new Recommend();
    Add_Command(reccomend);

    Icommand *help = new Help();
    Add_Command(help);
}