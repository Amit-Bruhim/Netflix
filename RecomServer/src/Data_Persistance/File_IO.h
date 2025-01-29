#pragma once

#include <iostream>
#include "Data_Persistance.h"


// this class will implement Data_Persistance on the local File System
class File_IO : public Data_Persistance {

// methods
public:
    // Override the methods from Data_Persistance interface

    // constructor
    File_IO(data_manager *manager);
    // Loads and Create all necessary the objects for the app
    void Load_Data() override;
    // Loads and Create all movies for the app
    void Load_Movies() override;
    // Loads and Create all users for the app
    void Load_Users() override;
    // Write new movies to the relavent IO
    void Write_New_Movie(movie *new_movie) override;
    // Write new users to the relavent IO
    void Write_New_User(user *new_user) override;
    // Write new movies to a user, to the relavent IO
    void Write_New_Movie_To_User(user* user, movie* movie_id) override;
    // Deletes movie from user's movies data in the relavent IO
    void Delete_Movie_From_User(user* user, movie* movie_id) override;
    // gets a value and a column number, and check if the value exist in this column (CSV File)
    static bool Check_Value_In_Col_CSV(string file_path, unsigned long value, int col);
    // checks for a value and return the line he appeard in, if not exist return -1
    static int Find_Value_Line_CSV(string file_path, unsigned long value, int col);
    // check if file is empty
    static bool Is_File_Empty(string file_path);

};