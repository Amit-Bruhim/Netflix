#pragma once
#include "Icommand.h"

using namespace std;

class Help : public Icommand {

public:
    // constructor
    Help();

    // Overridden Execute Method
    string Execute(application* app, vector<string> args) override;
};
