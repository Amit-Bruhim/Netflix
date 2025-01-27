#pragma once

#include "../Basic_Classes/movie.h"
#include "../Basic_Classes/user.h"
#include "../Managers/data_manager.h"
#include <string>
#include <vector>
#include <map>
#include <optional>

using namespace std;

// this class will contain general functions
class utilities{
    // methods
    public:
    // method that prints the userid and all his movies
    static void Print_My_Movies(user* user);
    // method that prints all the users
    static void Print_All_Users(data_manager* manager);
    // method that prints all the movies
    static void Print_All_Movies(data_manager* manager);
    // method that prints all the users and their movies
    static void Print_All_Users_And_their_Movies(data_manager* manager);
    // method that checks if a string number type is of size unsinged long
    static bool Check_Unsinged_Long(string ID);
    // method that converts a string number to type unsinged long
    static unsigned long Covert_To_Unsinged_Long(string id);
    // method that gets a string and parse it into an vector(array) of strings
    static vector<string> Parse_String(string str);
    // method that gets a string and a char delimiter, parse it into an vector(array) of strings
    static vector<string> Parse_String(string str, char delimiter);
    // method that gets a string vector and cast it to unsigned long verctor. if not possible return nullptr
    static optional<vector<unsigned long>> Convert_Vector_To_Unsinged_Long(vector<string> args);

    // iterate over map values and delete all the objects
    template <typename K, typename V>
    static void Delete_Map_Objects (map<K ,V*> map){
        for (auto& pair : map) {
            delete(pair.second);    // Delete the object pointed to by pair.second
        }
        map.clear(); // clear the map after deleting the values
    };
};
