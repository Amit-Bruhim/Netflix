#include "test.h"
#include <gtest/gtest.h>
#include "../../src/Managers/application.h"
#include "../../src/Managers/data_manager.h"
#include "../../src/Data_Persistance/Data_Persistance.h"
#include "../../src/Data_Persistance/File_IO.h"
#include "../../src/Basic_Classes/user.h"
#include "../../src/Basic_Classes/movie.h"
#include "../../src/Exceptions/FileSystemException.h"
#include "../../src/Utilities/constants.h"
#include <fstream>

std::mutex locker;

class ApplicationTest : public ::testing::Test {
protected:

    // Objects shared across tests
    data_manager* dm;
    File_IO* dp;
    application* app;

    // Automatically called before each test
    void SetUp() override {
        dm = new data_manager();
        dp = new File_IO(dm);
        app = new application(dp, dm);
        app->Initialize();
    }

    // Automatically called after each test
    void TearDown() override {
        delete app;
        delete dp;
        delete dm;
    }

};


/* template
TEST( <TestName>, <SubTestName>) {

}

TEST_F( <ClassToTestName>, <SubTestName>) {

}

*/


/*****************************************/


// test the "400 Bad Request"
TEST_F(ApplicationTest, BadRequest1)
{
    string response;

    // undefined command
    try
    {
        response = app->Handle_Command("blabla");
    }
    catch (const exception &e)
    {
        response = e.what();
    }
    EXPECT_EQ(response, "400 Bad Request");

    // enter
    try
    {
        response = app->Handle_Command("\n");
    }
    catch (const exception &e)
    {
        response = e.what();
    }
    EXPECT_EQ(response, "400 Bad Request");

    // tab
    try
    {
        response = app->Handle_Command("\t");
    }
    catch (const exception &e)
    {
        response = e.what();
    }
    EXPECT_EQ(response, "400 Bad Request");

    // delete with one argument
    try
    {
        response = app->Handle_Command("DELETE 5");
    }
    catch (const exception &e)
    {
        response = e.what();
    }
    EXPECT_EQ(response, "400 Bad Request");

    // get with one argument
    try
    {
        response = app->Handle_Command("GET 5");
    }
    catch (const exception &e)
    {
        response = e.what();
    }
    EXPECT_EQ(response, "400 Bad Request");

    // delete with one argument
    try
    {
        response = app->Handle_Command("help yos");
    }
    catch (const exception &e)
    {
        response = e.what();
    }
    EXPECT_EQ(response, "400 Bad Request");
}


// test the "400 Bad Request"
TEST_F(ApplicationTest, BadRequest2)
{
    string response;

    // POST with one argument
    try
    {
        response = app->Handle_Command("POST 5");
    }
    catch (const exception &e)
    {
        response = e.what();
    }
    EXPECT_EQ(response, "400 Bad Request");

    // PATCH with one argument
    try
    {
        response = app->Handle_Command("PATCH 5");
    }
    catch (const exception &e)
    {
        response = e.what();
    }
    EXPECT_EQ(response, "400 Bad Request");

    // POST with string
    try
    {
        response = app->Handle_Command("POST 5 yosi");
    }
    catch (const exception &e)
    {
        response = e.what();
    }
    EXPECT_EQ(response, "400 Bad Request");

    // PATCH with string
    try
    {
        response = app->Handle_Command("PATCH 5 yosi");
    }
    catch (const exception &e)
    {
        response = e.what();
    }
    EXPECT_EQ(response, "400 Bad Request");

}

// test the "404 Not Found"
TEST_F(ApplicationTest, NotFound1)
{
    string response;

    // PATCH with unvalid arg
    try
    {
        response = app->Handle_Command("PATCH 1 1");
    }
    catch (const exception &e)
    {
        response = e.what();
    }
    EXPECT_EQ(response, "404 Not Found");

    // POST with unvalid arg
    app->Get_Commands().at("POST")->Execute(app, {"50", "10"});
    try
    {
        response = app->Handle_Command("POST 50 1");
    }
    catch (const exception &e)
    {
        response = e.what();
    }
    EXPECT_EQ(response, "404 Not Found");
}


// test the "404 Not Found"
TEST_F(ApplicationTest, NotFound2)
{
    string response;

    // Delete with unvalid arg
    try
    {
        response = app->Handle_Command("DELETE 1 1");
    }
    catch (const exception &e)
    {
        response = e.what();
    }
    EXPECT_EQ(response, "404 Not Found");

    // get with unvalid arg
    try
    {
        response = app->Handle_Command("GET 1 1");
    }
    catch (const exception &e)
    {
        response = e.what();
    }
    EXPECT_EQ(response, "404 Not Found");
}


// creating user with one new movie
TEST_F( ApplicationTest, PostCommand1) {

    // check that the movie and user doesnt exist
    EXPECT_EQ (app->Get_data_manager()->Get_User(1), nullptr);
    EXPECT_EQ (app->Get_data_manager()->Get_Movie(700), nullptr);
    // try to create
    string response = app->Get_Commands().at("POST")->Execute(app, {"1", "700"});
    // check if created sucessfully
    user * u = app->Get_data_manager()->Get_User(1);
    EXPECT_NE(u, nullptr);
    set<unsigned long> m = {700};
    EXPECT_EQ (u->Get_Movies(), m);
    EXPECT_EQ (response, "201 Created");

}


// test creating a user with an existing movie and non existing movies
TEST_F( ApplicationTest, PostCommand2) {

    // check that the movie and user doesnt exist
    EXPECT_EQ (app->Get_data_manager()->Get_User(2), nullptr);
    EXPECT_EQ (app->Get_data_manager()->Get_Movie(100), nullptr);
    EXPECT_EQ (app->Get_data_manager()->Get_Movie(300), nullptr);
    EXPECT_NE (app->Get_data_manager()->Get_Movie(700), nullptr);
    // try to create
    string response = app->Get_Commands().at("POST")->Execute(app, {"2", "100", "300", "700"});
    // check if created sucessfully
    user * u = app->Get_data_manager()->Get_User(2);
    EXPECT_NE(u, nullptr);
    set<unsigned long> m = {100, 300, 700};
    EXPECT_EQ (u->Get_Movies(), m);
    EXPECT_EQ (response, "201 Created");

}

// creating a user with an existing movie
TEST_F( ApplicationTest, PostCommand3) {

    // check that the user doesnt exist and movie does
    EXPECT_EQ (app->Get_data_manager()->Get_User(3), nullptr);
    EXPECT_NE (app->Get_data_manager()->Get_Movie(700), nullptr);
    // try to create
    string response = app->Get_Commands().at("POST")->Execute(app, {"3", "700"});
    // check if created sucessfully
    user * u = app->Get_data_manager()->Get_User(3);
    EXPECT_NE(u, nullptr);
    set<unsigned long> m = {700};
    EXPECT_EQ (u->Get_Movies(), m);
    EXPECT_EQ (response, "201 Created");

}


// test creating user that already exist
TEST_F( ApplicationTest, PostCommand4) {

    // check that the user exist and the movie doesnt exist
    EXPECT_NE (app->Get_data_manager()->Get_User(2), nullptr);
    EXPECT_EQ (app->Get_data_manager()->Get_Movie(200), nullptr);
    // try to create
    string response;
    try
    {
        response = app->Get_Commands().at("POST")->Execute(app, {"2", "200"});
    }
    catch (const exception &e)
    {
        response = e.what();
    }
    // check if created sucessfully
    user * u = app->Get_data_manager()->Get_User(2);
    EXPECT_EQ(app->Get_data_manager()->Get_Movie(200), nullptr);
    set<unsigned long> m = {100, 300, 700};
    EXPECT_EQ (u->Get_Movies(), m);
    EXPECT_EQ (response, "404 Not Found");

}


// add new movie to existing user
TEST_F( ApplicationTest, PatchCommand1) {

    // check that the user exist, movie doesnt exist
    EXPECT_NE (app->Get_data_manager()->Get_User(1), nullptr);
    EXPECT_EQ (app->Get_data_manager()->Get_Movie(1000), nullptr);
    // add movie to user
    string response = app->Get_Commands().at("PATCH")->Execute(app, {"1", "1000"});
    // check if added sucessfully
    user * u = app->Get_data_manager()->Get_User(1);
    set<unsigned long> m = {700, 1000};
    EXPECT_EQ (u->Get_Movies(), m);
    EXPECT_EQ (response, "204 No Content");

}


// add existing movie to existing user
TEST_F( ApplicationTest, PatchCommand2) {
    
    // check that the user exist, movie doesnt exist
    EXPECT_NE (app->Get_data_manager()->Get_User(1), nullptr);
    user * u = app->Get_data_manager()->Get_User(1);
    set<unsigned long> cur_m = u->Get_Movies();
    EXPECT_NE (app->Get_data_manager()->Get_Movie(300), nullptr);
    EXPECT_EQ (cur_m.find(300), cur_m.end());
    // add movie to user
    string response = app->Get_Commands().at("PATCH")->Execute(app, {"1", "300"});
    // check if added sucessfully
    set<unsigned long> m = {300, 700, 1000};
    EXPECT_EQ (u->Get_Movies(), m);
    EXPECT_EQ (response, "204 No Content");

}


// add new movie to non-existing user
TEST_F( ApplicationTest, PatchCommand3) {

    // check that the movie and user doesnt exist
    EXPECT_EQ (app->Get_data_manager()->Get_User(5), nullptr);
    EXPECT_EQ (app->Get_data_manager()->Get_Movie(200), nullptr);
    // try to create
    string response;
    try
    {
        response = app->Get_Commands().at("PATCH")->Execute(app, {"5", "200"});
    }
    catch (const exception &e)
    {
        response = e.what();
    }
    // check if created sucessfully
    EXPECT_EQ (app->Get_data_manager()->Get_User(5), nullptr);
    EXPECT_EQ(app->Get_data_manager()->Get_Movie(200), nullptr);
    EXPECT_EQ (response, "404 Not Found");

}


// add existing movie to non-existing user
TEST_F( ApplicationTest, PatchCommand4) {

    // check that the movie and user doesnt exist
    EXPECT_EQ (app->Get_data_manager()->Get_User(5), nullptr);
    EXPECT_NE (app->Get_data_manager()->Get_Movie(300), nullptr);
    // try to create
    string response;
    try
    {
        response = app->Get_Commands().at("PATCH")->Execute(app, {"5", "300"});
    }
    catch (const exception &e)
    {
        response = e.what();
    }
    // check if created sucessfully
    EXPECT_EQ (app->Get_data_manager()->Get_User(5), nullptr);
    EXPECT_EQ (response, "404 Not Found");

}


TEST_F(ApplicationTest, Getommand1) {

    app->Get_Commands().at("POST")->Execute(app, {"80", "801", "802", "803"});
    app->Get_Commands().at("POST")->Execute(app, {"81", "801", "804"});
    app->Get_Commands().at("POST")->Execute(app, {"82", "801", "802"});

    string response = app->Get_Commands().at("GET")->Execute(app, {"80", "803"});

    EXPECT_EQ(response, "200 Ok\n\n");
}

TEST_F(ApplicationTest, GetCommand2) {

    app->Get_Commands().at("POST")->Execute(app, {"83", "801" });
    app->Get_Commands().at("POST")->Execute(app, {"84", "801", "804"});
    app->Get_Commands().at("POST")->Execute(app, {"85", "801", "802"});

    string response = app->Get_Commands().at("GET")->Execute(app, {"83", "801"});

    EXPECT_EQ(response, "200 Ok\n\n802 804 803");
}

// TEST_F(ApplicationTest, DeleteCommand1) {
//     app->Get_Commands().at("POST")->Execute(app, {"86", "805"});
//     string response;

//     try {
//         app->Get_Commands().at("DELETE")->Execute(app, {"86", "805", "801"});
//     } 
//     catch (const exception &e) {
//         response = e.what();
//     }
//     EXPECT_EQ (response, "404 Not Found");

// }

// TEST_F(ApplicationTest, DeleteCommand2) {
//     app->Get_Commands().at("POST")->Execute(app, {"87", "805"});
//     string response;

//     try {
//         app->Get_Commands().at("DELETE")->Execute(app, {"87", "805", "rt"});
//     } 
//     catch (const exception &e) {
//         response = e.what();
//     }
//     EXPECT_EQ (response, "400 Bad Request");

// }


// clean data written in prev tests
TEST ( CleanDataFiles, MoviesData) {
    ofstream file("../../data/Movies.csv");
    if (!file.is_open())
    {
        throw FileSystemException(); // file is in use
    }
    file.close();
}


// clean data written in prev tests
TEST ( CleanDataFiles, UsersData) {
    ofstream file("../../data/Users.csv");
    if (!file.is_open())
    {
        throw FileSystemException(); // file is in use
    }
    file.close();
}


int main(int argc, char** argv){
    ::testing::InitGoogleTest(&argc, argv);
    return RUN_ALL_TESTS();
}
