#include "Help.h"
#include <map>
#include "../IO/console.h"
#include "../Utilities/utilities.h"
#include <algorithm>
#include "../Exceptions/BadRequestException.h"

//constractor
Help::Help(){
    this->order = 1000000;
    this->printing_string = "help";
    this->command_name = "help";
}


string Help::Execute(application* app, vector<string> args) {
    // Validate number of args is 0
    if (args.size() != 0) {
        throw BadRequestException();
    }

    // Get the commands map from the app
    map<string, Icommand*> orders = app->Get_Commands();

    // Create a vector to store the commands, excluding "help"
    vector<pair<string, string>> sortedCommands;
    string helpCommand;

    // Iterate through the map and separate "help" from other commands
    for (const auto& entry : orders) {
        string command_name = entry.first;  // Extract command name
        Icommand* command_obj = entry.second; // Extract command object

        // If the command is "help", store it separately
        if (command_name == "help") {
            helpCommand = command_obj->Get_Printing_String();
        } else {
            // Otherwise, add it to the list for sorting
            sortedCommands.push_back({command_name, command_obj->Get_Printing_String()});
        }
    }

    // Sort the vector alphabetically by command name
    sort(sortedCommands.begin(), sortedCommands.end());

    // Prepare the response by concatenating the sorted commands
    string response;
    for (size_t i = 0; i < sortedCommands.size(); i++) {
        response += sortedCommands[i].second+ "\n";
    }

    // Add the "help" command at the end
    if (!helpCommand.empty()) {
        response += helpCommand;
    }

    return response;
}
