#include "InvalidInputException.h"

static const char* message = "invalid input";

// methods
const char* InvalidInputException::what() const throw(){
    return message;
}
