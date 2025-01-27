#include "File_IO.h"
#include "../Utilities/utilities.h"
#include "../Exceptions/NotFoundException.h"
#include <fstream>
#include <vector>
#include <set>

using namespace std;

File_IO::File_IO(data_manager *manager)
{
    this->manager = manager;
};

void File_IO::Load_Data()
{
    // load the movies
    File_IO::Load_Movies();
    // load the users
    File_IO::Load_Users();
}

void File_IO::Load_Movies()
{
    // create file input stream and try to open the file
    ifstream file("../../data/Movies.csv");
    // Check if the file is open
    if (!file.is_open())
    {
        throw NotFoundException(); // file is in use
    }

    // loop over the lines and get all movies in set
    string line;
    set<string> movies;
    while (getline(file, line))
    {
        movies.insert(line);
    }

    // add movies to the data manager
    for (string id : movies)
    {
        movie *new_movie = new movie(utilities::Covert_To_Unsinged_Long(id));
        this->manager->Add_Movie(new_movie);
    }

    file.close(); // close stream
}

void File_IO::Load_Users()
{
    // create file input stream and try to open the file
    ifstream file("../../data/Users.csv");
    // Check if the file is open
    if (!file.is_open())
    {
        throw NotFoundException(); // file is in use
    }

    // loop over the lines, get each user and his movies
    string line;
    while (getline(file, line))
    {
        vector<string> arr = utilities::Parse_String(line, ',');                 // put user_id in index 0, and rest of values in next indexes
        unsigned long user_id = utilities::Covert_To_Unsinged_Long(arr.front()); // get first value
        arr.erase(arr.begin());                                                  // removes user_id from vertor
        // create a set of movies
        set<unsigned long> movies;
        for (string movie_id : arr)
        {
            movies.insert(utilities::Covert_To_Unsinged_Long(movie_id));
        }
        // create a new user and add him to the data manager
        user *new_user = new user(user_id, movies);
        this->manager->Add_User(new_user);
    }

    file.close(); // close stream
}

void File_IO::Write_New_Movie(movie *new_movie)
{
    // get movie id to add
    unsigned long new_movie_id = new_movie->Get_Movie_ID();

    // create output stream for the file
    ofstream file("../../data/Movies.csv", ios::app); // append to end of file flag
    if (!file.is_open())
    {
        throw NotFoundException(); // file is in use
    }
    // write the new data into the file
    if (!File_IO::Is_File_Empty("../../data/Movies.csv"))
    {
        file << "\n"; // if file not empty move to a new line
    }
    file << new_movie_id;
    // Close the file after writing
    file.close();
}

void File_IO::Write_New_User(user *new_user)
{
    // get user id to add
    unsigned long new_user_id = new_user->Get_User_ID();

    // create output stream for the file
    ofstream file("../../data/Users.csv", ios::app); // append to end of file flag
    if (!file.is_open())
    {
        throw NotFoundException(); // file is in use
    }
    // write the new data into the file
    if (!File_IO::Is_File_Empty("../../data/Users.csv"))
    {
        file << "\n"; // if file not empty move to a new line
    }
    file << new_user_id;
    for (const unsigned long movie_id : new_user->Get_Movies())
    {
        file << "," << movie_id;
    }
    // Close the file after writing
    file.close();
}

void File_IO::Write_New_Movie_To_User(user *user, movie *new_movie)
{
    unsigned long user_id = user->Get_User_ID();
    unsigned long new_movie_id = new_movie->Get_Movie_ID();

    // create file input stream and try to open the file
    ifstream ifile("../../data/Users.csv");
    // Check if the file is open
    if (!ifile.is_open())
    {
        throw NotFoundException(); // file is in use
    }

    // get all the data into vector
    string line;
    vector<string> data;
    while (getline(ifile, line))
    {
        data.push_back(line);
    }
    ifile.close(); // close stream

    // get user row
    int row = File_IO::Find_Value_Line_CSV("../../data/Users.csv", user_id, 1) - 1; // minus 1 is because vector starts from 0
    // add new movie to the user data
    data[row] = data[row] + "," + to_string(new_movie_id);

    // rewrite all the data in the file
    ofstream ofile("../../data/Users.csv");
    for (int i = 0; i < data.size(); i++)
    {
        if ((File_IO::Is_File_Empty("../../data/Users.csv")) && (i == 0))
        {
            ofile << data[i]; // handle first line
        }
        else
        {
            ofile << endl << data[i]; // handle rest of lines
        }
    }
    ofile.close();

}


void File_IO::Delete_Movie_From_User(user* user, movie* movie_id)
{
    unsigned long user_id = user->Get_User_ID();
    unsigned long del_movie_id = movie_id->Get_Movie_ID();

    // create file input stream and try to open the file
    ifstream ifile("../../data/Users.csv");
    // Check if the file is open
    if (!ifile.is_open())
    {
        throw NotFoundException(); // file is in use
    }

    // get all the data into vector
    string line;
    vector<string> data;
    while (getline(ifile, line))
    {
        data.push_back(line);
    }
    ifile.close(); // close stream

    // get user row
    int row = File_IO::Find_Value_Line_CSV("../../data/Users.csv", user_id, 1) - 1; // minus 1 is because vector starts from 0
    // remove the movie from user's data
    string sub_str_to_del = "," + to_string(del_movie_id);
    int start_pos = data[row].find(sub_str_to_del);
    int len = sub_str_to_del.length();
    data[row].replace(start_pos, len, "");

    // rewrite all the data in the file
    ofstream ofile("../../data/Users.csv");
    for (int i = 0; i < data.size(); i++)
    {
        if ((File_IO::Is_File_Empty("../../data/Users.csv")) && (i == 0))
        {
            ofile << data[i]; // handle first line
        }
        else
        {
            ofile << endl << data[i]; // handle rest of lines
        }
    }
    ofile.close();    
}


bool File_IO::Check_Value_In_Col_CSV(string file_path, unsigned long value, int col)
{
    // create file input stream and try to open the file
    ifstream file(file_path);
    // Check if the file is open
    if (!file.is_open())
    {
        throw NotFoundException(); // file is in use
    }

    // loop over the lines and check if it exist in the specific column
    string line;
    // Read the file line by line
    while (getline(file, line))
    {
        vector<string> arr = utilities::Parse_String(line, ',');
        // check if a valid column was given
        if (col > arr.size() || col < 0)
        {
            return false;
        }
        else
        {
            string val_in_str = to_string(value);
            int col_indx = col - 1; // match the correct index in the array for the needed column
            // check if the value exists
            if (arr[col_indx] == val_in_str)
            {
                return true;
            }
        }
    }

    // no value matched
    return false;
}

int File_IO::Find_Value_Line_CSV(string file_path, unsigned long value, int col)
{
    // create file input stream and try to open the file
    ifstream file(file_path);
    // Check if the file is open
    if (!file.is_open())
    {
        throw NotFoundException(); // file is in use
    }

    // loop over the lines and check if it exist in the specific column
    string line;
    int row = 1;
    // Read the file line by line
    while (getline(file, line))
    {
        vector<string> arr = utilities::Parse_String(line, ',');
        // check if a valid column was given
        if (col > arr.size() || col < 0)
        {
            return -1;
        }
        else
        {
            string val_in_str = to_string(value);
            int col_indx = col - 1; // match the correct index in the array for the needed column
            // check if the value exists
            if (arr[col_indx] == val_in_str)
            {
                return row;
            }
        }
        row += 1;
    }

    // no value matched
    return -1;
}

bool File_IO::Is_File_Empty(string file_path)
{
    // create file input stream and try to open the file
    ifstream file(file_path);

    // Check if the file is open
    if (!file.is_open())
    {
        throw NotFoundException(); // file is in use
    }


    string firstLine; 
    // Use getline() to read the first line of the file
    if (getline(file, firstLine)) {
        return false;  // was able to get a line, the file is not empty
    }
    else {
        return true;
    }
}