#include "console.h"

string console::Read(){
    string message;
    getline(cin, message);
    return message;
}

void console::Write(string message){
    cout << message;
}

int console::Create_Connection(){
    return 0;
}

void console::Close_Connection(){
    
}
