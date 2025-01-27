#pragma once

#include <string>

using namespace std;

// this interface will handle the input and output in the program
class IO{
    // methods
    public:
    // function that reads data from the user
    virtual string Read() = 0;
    // function that writes data to the user
    virtual void Write(string message) = 0;
    // method that create connection with the client
    virtual int Create_Connection() = 0;
    // method that close connection with the client
    virtual void Close_Connection() = 0;
}; 