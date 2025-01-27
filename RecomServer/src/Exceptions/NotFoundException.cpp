#include "NotFoundException.h"

static const char* message = "404 Not Found";

// methods
const char* NotFoundException::what() const throw(){
    return message;
}
