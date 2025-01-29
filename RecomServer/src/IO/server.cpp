#include "server.h"

std::mutex locker;

int main(int argc, char *argv[])
{
    server server(LISTENERS);

    // validate input
    if (!(server.Validate_Input(argc, argv)))
    {
        throw InvalidInputException();
    }
    int port = atoi(argv[EXPECTED_PORT_INDEX]);

    // initialize the server
    try
    {
        server.Initialize(port);
    }
    catch (const exception &e)
    {
        // catch any other type of exception and throw it as it is
        std::exception_ptr exPtr = std::current_exception();
        throw;
    }

    while (true)
    {
        int client = server.Create_Connection();
        server.Get_Threadpool()->addTask([&server, client]() {
            server.Run(client);
        });
    }
    
    

}

ThreadPool* server::Get_Threadpool() {
        return this->threadPool;
    }

server::server(size_t numThreads) {
    threadPool = new ThreadPool(numThreads);
}


void server::Run(int client_sock)
{
    char buffer[4096];
    int size = sizeof(buffer);
    // keep running as long as the client send data
    while (true)
    {

        // initialize the buffer
        memset(buffer, 0, sizeof(buffer));

        // read request from the user
        try
        {
            this->Read(buffer, size, client_sock);
        }
            catch (const ConnectionClosedException &e)
        {
            close(client_sock);
            return;
        }
        catch (const exception &e)
        {
        // catch any other type of exception and throw it as it is
        std::exception_ptr exPtr = std::current_exception();
        throw;
        }

        string request = string(buffer);
        // initialize the buffer
        memset(buffer, 0, sizeof(buffer));
        // initialize string for the response
        string response;

        // let the app handle the request
        try
        {
            // !!!!!!!!!!
            response = this->app->Handle_Command(request);
            response += '\n';
        }
        catch (const exception &e)
        {
            response = string(e.what()) + "\n";
        }

        // write response to the user
        try
        {
            this->Write(response, client_sock);
        }
        catch (const exception &e)
        {
        // catch any other type of exception and throw it as it is
        std::exception_ptr exPtr = std::current_exception();
        throw;
        }
    }
}

void server::Read(char buffer[], int size, int client_sock)
{
    // waiting to recive data from the user
    int expected_data_len = size;
    int read_bytes = recv(client_sock, buffer, expected_data_len, 0);
    if (read_bytes == 0)
    { 
        throw ConnectionClosedException();
    }
    else if (read_bytes < 0)
    {
        throw runtime_error("something went wrong with the input");
    }
}

void server::Write(string message,int client_sock)
{
    // send the message
    int sent_bytes = send(client_sock, message.c_str(), message.size(), 0);

    if (sent_bytes < 0)
    {
        throw runtime_error("something went wrong with the output");
    }
}


int server::Create_Connection()
{
    // wait for the next client
    unsigned int addr_len = sizeof(client_sin);
    int client_sock = accept(sock, (struct sockaddr *)&client_sin, &addr_len);
    if (client_sock < 0)
    {
        throw runtime_error("failed to accept client");
    }
    return client_sock;
}

void server::Initialize(int port)
{
    this->port = port;

    // create new socket with IPv4 and tcp protocol
    int sock = socket(AF_INET, SOCK_STREAM, 0);
    if (sock < 0)
    {
        throw runtime_error(FAILED_SOCKET_CREATION);
    }
    this->sock = sock;

    // initialize the the kind of the ip (IPv4)
    // and the port of the server
    memset(&sin, 0, sizeof(sin));
    sin.sin_family = AF_INET;
    sin.sin_addr.s_addr = INADDR_ANY;
    sin.sin_port = htons(port);

    // asking the operating system to listen the port
    if (bind(sock, (struct sockaddr *)&sin, sizeof(sin)) < 0)
    {
        throw runtime_error(FAILED_BIND);
    }

    // limit the amount of clients that can wait
    if (listen(sock, LISTENERS) < 0)
    {
        throw runtime_error(FAILED_LISTENNING);
    }

    Create_App();
}

void server::Create_App()
{
    // create all the required arguments and the app
    data_manager *manager = new data_manager();
    Data_Persistance *dp = new File_IO(manager);
    application *app = new application(dp, manager);
    this->app = app;
    app->Initialize();
}

bool server::Validate_Input(int argc, char *argv[])
{
    // check that only one argument was in the input
    // (+1 for the name of the file)
    if (argc != EXPECTED_ARGC + 1)
    {
        return false;
    }

    // validate that the input was a number
    char *end;
    long port = strtol(argv[EXPECTED_PORT_INDEX], &end, BASE);
    if (*end != NULL_CHARACTER)
    {
        return false;
    }

    // validate that the input is a legal port number
    if (port < 0 || port > MAX_PORT)
    {
        return false;
    }

    // the input is valid
    return true;
}
