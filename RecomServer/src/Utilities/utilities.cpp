#include "utilities.h"
#include <iostream>
#include <cctype>
#include <sstream>

using namespace std;

// methods
void utilities::Print_My_Movies(user *user)
{
    // print the userID
    cout << "userID: " << user->Get_User_ID() << endl;
    // iterate over the movies and print them
    set<unsigned long> movies = user->Get_Movies();
    cout << "movies:";
    for (unsigned long movie : movies)
    {
        cout << " " << movie;
    }
    cout << endl;
}

void utilities::Print_All_Users(data_manager *manager)
{
    map<unsigned long, user *> users = manager->Get_Users();
    cout << "list of all the users:" << endl;
    // iterate over the users and print them
    for (pair<unsigned long, user *> pair : users)
    {
        cout << pair.first << ", ";
    }
    cout << endl;
}

void utilities::Print_All_Movies(data_manager *manager)
{
    map<unsigned long, movie *> movies = manager->Get_Movies();
    cout << "list of all the movies:" << endl;
    // iterate over the movies and print them
    for (pair<unsigned long, movie *> pair : movies)
    {
        cout << pair.first << ", ";
    }
    cout << endl;
}

void utilities::Print_All_Users_And_their_Movies(data_manager *manager)
{
    map<unsigned long, user *> users = manager->Get_Users();
    cout << "list of all the users and their movies:" << endl;
    // iterate over the users and print them and their movies
    for (pair<unsigned long, user *> pair : users)
    {
        utilities::Print_My_Movies(pair.second);
    }
}

bool utilities::Check_Unsinged_Long(string ID){
    unsigned long ID_to_int  = 0;
    //check if string is longare then max possible
    if(ID.length()>10){
        return false;
        }
        //check that all chars are numbers
    for (char c : ID) {
        if (!std::isdigit(c)) {
            return false;
            }
        }
        //convert string to int
    for (char c : ID){
        int digit = c - '0';
        unsigned long int temp  = ID_to_int;
        ID_to_int *= 10;
        ID_to_int += digit;
        }
    for (auto it = ID.rbegin(); it != ID.rend(); ++it) {
        // Extract the last digit of the number
        unsigned long temp = ID_to_int;
        int last_digit = temp % 10;

        // Compare the last digit of the number with the current character in the string
        if (last_digit != (*it - '0')) { 
            return false; // If there's a mismatch, return false
        }
        // Remove the last digit from the number
        ID_to_int /= 10; 
    }
        
        return true;
}

unsigned long utilities::Covert_To_Unsinged_Long(string id) {
    unsigned long int ID_to_int = 0;
    for (char c : id) {
        int digit = c - '0';
        ID_to_int *= 10;
        ID_to_int += digit;
    }
    return ID_to_int;
}


vector<string> utilities::Parse_String(string str) {
    vector<string> arr; // vector to store words
    string word;        // temporary variable to store each word

    for (size_t i = 0; i < str.length(); ++i) {
        if (str[i] == ' ') {
            // If a space is encountered, add the word to the vector if it has content
            if (!word.empty()) {
                arr.push_back(word);
                word.clear(); // reset the word
            }
        } else {
            // Add the character to the word
            word += str[i];
        }
    }

    // Add the last word if it's not empty
    if (!word.empty()) {
        arr.push_back(word);
    }

    return arr; // return the vector
}


vector<string> utilities::Parse_String(string str, char delimiter) {
    // Create a vector to store the string words
    vector<string> arr;
    
    // Create a stringstream from the input string
    stringstream ss(str);
    string word;
    
    // Use getline to split by the delimiter
    while (getline(ss, word, delimiter)) {
        arr.push_back(word);  // Add each word to the vector
    }
    
    return arr;  // Return the vector containing split words
}


optional<vector<unsigned long>> utilities::Convert_Vector_To_Unsinged_Long(vector<string> args){
    vector<unsigned long> casted_args;  // create empty vector
    for (string s : args){
        if(!utilities::Check_Unsinged_Long(s)){
            return nullopt;   // not a valid number
        }
        casted_args.push_back(utilities::Covert_To_Unsinged_Long(s));   // cast current string to unsigned long
    }
    return casted_args;
}