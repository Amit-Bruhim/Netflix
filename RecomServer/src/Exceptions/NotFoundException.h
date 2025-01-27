#pragma once

#include <exception>
#include <string>

using namespace std;


// this class will implement exception for the cases
// the user enters an input that is maybe valid but doesn't
// match the data we have
class NotFoundException : public exception {

    // methods
    public:
    // return the error message
    const char* what() const throw() override;

};