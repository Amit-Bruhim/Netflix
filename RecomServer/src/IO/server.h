#pragma once

// include
#include <iostream>
#include <sys/socket.h>
#include <stdio.h>
#include <netinet/in.h>
#include <arpa/inet.h>
#include <unistd.h>
#include <string.h>
#include "IO.h"
#include "../Exceptions/ConnectionClosedException.h"
#include "../Exceptions/InvalidInputException.h"
#include <exception>
#include "../Managers/data_manager.h"
#include "../Managers/application.h"
#include "../Data_Persistance/File_IO.h"
#include "../IO/console.h"
#include "../Managers/application.h"
#include <cstdlib>
#include <thread>
#include "../Utilities/constants.h"
#include <functional> 
#include "ThreadPool.h" 


// Constants

// maximum port exists
const int MAX_PORT = 65535;
// the amount of expected args
const int EXPECTED_ARGC = 1;
// the expected index for the port in argv
const int EXPECTED_PORT_INDEX = 1;
// base number system
const int BASE = 10;
// amount of clients that can wait
const int LISTENERS = 10;
// null char
const char NULL_CHARACTER = '\0';
// failed bind string
const string FAILED_BIND = "failed to bind socket";
// failed socket creation
const string FAILED_SOCKET_CREATION = "failed to create socket";
// failed listening
const string FAILED_LISTENNING = "failed to listen socket";


// this class will be the server of the app
class server
{
    // members
private:
    // the number of the port
    int port;
    // the number of the socket
    int sock;
    // // the number of the socket of the client
    // int client_sock;
    // struct that contains the the kind of the ip (IPv4)
    // and the port of the server
    struct sockaddr_in sin;
    // struct that contains the the kind of the ip (IPv4)
    // and the port of the client
    struct sockaddr_in client_sin;
    // the app
    application* app;
    // threadpool
    ThreadPool* threadPool;

    // methods
public:
    // validate the input
    bool Validate_Input(int argc, char *argv[]);
    // initialize the server
    void Initialize(int port);
    // method that create connection with the client
    int Create_Connection();
    // create the app
    void Create_App();
    // run the server
    void Run(int client_sock);
    // read data from the user
    void Read(char buffer[], int size, int client_sock);
    // write data to the user
    void Write(string message, int client_sock);
    //open each thread and run it
    void Manage_Thread(server &server);
    // constructor
    server(size_t numThreads);
    // getter
    ThreadPool* Get_Threadpool();


};
