#include "ConnectionClosedException.h"

static const char* message = "connection closed";

// methods
const char* ConnectionClosedException::what() const throw(){
    return message;
}
