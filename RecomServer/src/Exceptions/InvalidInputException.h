#pragma once

#include <exception>
#include <string>

using namespace std;


// this class will implement exception for the cases
// the user enters an input to the main that is unvalid
class InvalidInputException : public exception {

    // methods
    public:
    // return the error message
    const char* what() const throw() override;

};