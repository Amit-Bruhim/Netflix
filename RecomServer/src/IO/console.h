#pragma once

#include <iostream>
#include "IO.h"


// this class will implement IO on the console
class console : public IO{
    // methods
    public:
    string Read() override;
    void Write(string message) override;
    int Create_Connection() override;
    void Close_Connection() override;


};