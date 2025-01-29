#include "BadRequestException.h"

static const char* message = "400 Bad Request";

// methods
const char* BadRequestException::what() const throw(){
    return message;
}
