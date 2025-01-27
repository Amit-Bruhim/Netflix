#pragma once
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
#include "Icommand.h"
#include "../Utilities/constants.h"
class application;
using namespace std;

/* fields are inherited from the interface
should have the following fields:
    *   int order
    *   string printing_string
    *   string command_name
    *   
*/

class Delete : public Icommand{
public:
    Delete();

    //virtual bool Is_Arg_Valid(application* app, std::vector<std::string> args); // Declaration
    string Execute(application* app, vector<string> args) override;
};
