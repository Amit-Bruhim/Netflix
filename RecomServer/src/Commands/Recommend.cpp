#include "Recommend.h"
#include "../Utilities/utilities.h"
#include "../IO/console.h"
#include <map>
#include <set>
#include <vector>
#include <iostream>
#include <algorithm>
#include "../Exceptions/BadRequestException.h"

using namespace std;

// Constructor for Recommend
Recommend::Recommend() {
    this->printing_string = "GET, arguments: [userid] [movieid]";
    this->command_name = "GET";
    this->order = 2;
}

string Recommend::Execute(application* app, vector<string> args) {
    locker.lock();
    // Validate number of args
    if (args.size() != 2) {
        locker.unlock();
        throw BadRequestException();
    }
        if (!utilities::Check_Unsinged_Long(args[0]) || !utilities::Check_Unsinged_Long(args[1])) {
            // Throw if validation fails
            locker.unlock();
        throw BadRequestException(); 
    }

    // Step 2: Convert arguments to unsigned long
    unsigned long user_id = utilities::Covert_To_Unsinged_Long(args[0]);
    unsigned long movie_id = utilities::Covert_To_Unsinged_Long(args[1]);

    // Step 3: Validate user and movie existence
    user* original_user = app->Get_data_manager()->Get_User(user_id);
    if (!original_user) {
        locker.unlock();
        throw NotFoundException();
    }

    movie* target_movie = app->Get_data_manager()->Get_Movie(movie_id);
    if (!target_movie) {
        locker.unlock();
        throw NotFoundException();
    }

    // Step 4: Get recommendations
    vector<unsigned long> recommendations = Recommend::Calculate_Recommendations(original_user, movie_id, app);
    string response= "200 Ok\n\n";
    // Step 5: Output recommendations
    if (recommendations.empty()) {
        locker.unlock();
        return response;
    }

    // return the recommended movie IDs
    for (size_t i = 0; i < recommendations.size(); ++i) {
        response += to_string(recommendations[i]);
        if (i + 1 < recommendations.size()) {
            response += " ";
        }
    }
    locker.unlock();
    return response;
    }
    
// Private method to calculate recommendations
vector<unsigned long> Recommend::Calculate_Recommendations(user* original_user, unsigned long movie_id,application* app) {
    map<unsigned long, int> movie_relevance;

    // Step 1: Get all users who watched the movie (except the original user)
    set<unsigned long> users_who_watched = this->Get_Users_Who_Watched(movie_id, original_user->Get_User_ID(), app);

    // Step 2: Calculate shared movie counts for each user
    map<unsigned long, int> shared_movie_counts = Calculate_Shared_Movies(original_user, users_who_watched,app);
    // Step 3: Calculate movie relevance based on shared movie counts
    for (const std::pair<unsigned long, int>& entry : shared_movie_counts) {
        unsigned long other_user_id = entry.first; 
        int shared_count = entry.second;           
        user* other_user = app->Get_data_manager()->Get_User(other_user_id);
        // Skip if user is not found
        if (!other_user) continue; 

            // Iterate over the movies of the other user
            for (unsigned long movie : other_user->Get_Movies()) {
                // Only consider unseen movies
                if (movie != movie_id && !original_user->Get_Movies().count(movie)) { 
                    movie_relevance[movie] += shared_count; 
                }
            }
    }

    // Step 4: Sort and return the top 10 recommendations
    return Rank_Movies_By_Popularity(movie_relevance);
}

// Method to find all users who watched the movie
set<unsigned long> Recommend::Get_Users_Who_Watched(unsigned long movie_id, unsigned long user_id,application* app) {
    set<unsigned long> users_who_watched;
    map<unsigned long, user*> all_users =app->Get_data_manager()->Get_Users(); // Retrieve all users

    for (auto it = all_users.begin(); it != all_users.end(); ++it) {
         // User ID
        unsigned long id = it->first;      
        // User pointer
        user* user_ptr = it->second;       
        if (id != user_id && user_ptr->Get_Movies().count(movie_id)) {
            users_who_watched.insert(id);
        }
    }

    return users_who_watched;
}

// method to calculate shared movie counts
map<unsigned long, int> Recommend::Calculate_Shared_Movies(user* original_user, set<unsigned long>& users_who_watched, application* app) {
    map<unsigned long, int> shared_movie_counts;

    for (unsigned long other_user_id : users_who_watched) {
        user* other_user = app->Get_data_manager()->Get_User(other_user_id);
        if (!other_user) continue;

        int shared_count = 0;
        for (unsigned long movie : other_user->Get_Movies()) {
            if (original_user->Get_Movies().count(movie)) {
                shared_count++;
            }
        }
        // Only add to shared_movie_counts if there are shared movies
        if (shared_count > 0) {
            shared_movie_counts[other_user_id] = shared_count;
        }
    
    }
    
    return shared_movie_counts;
}

    // Private method to rank movies by popularity and return top 10
    vector<unsigned long> Recommend::Rank_Movies_By_Popularity(map<unsigned long, int>& movie_relevance) {
    vector<pair<unsigned long, int>> sorted_movies(movie_relevance.begin(), movie_relevance.end());

sort(sorted_movies.begin(), sorted_movies.end(), [](const pair<unsigned long, int>& a, const pair<unsigned long, int>& b) {
    // Higher relevance first
    if (a.second != b.second) return a.second > b.second;
    // Lower movie ID first
    return a.first < b.first; 
    });

    // Extract the top 10 movie IDs
    vector<unsigned long> top_recommendations;
    for (size_t i = 0; i < sorted_movies.size() && i < 10; ++i) {
        top_recommendations.push_back(sorted_movies[i].first);
    }

    return top_recommendations;
}