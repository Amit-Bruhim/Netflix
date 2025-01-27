#include "FileSystemException.h"

static const char* message = "110 ERROR_OPEN_FAILED";

// methods
const char* FileSystemException::what() const throw(){
    return message;
}
