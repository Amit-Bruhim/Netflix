package com.example.netflix_android.API;

import android.util.Log;

import androidx.lifecycle.MutableLiveData;
import androidx.lifecycle.MutableLiveData;
import com.example.netflix_android.Entities.HomePageMovieByCat;
import com.example.netflix_android.Entities.Movie;
import com.example.netflix_android.Entities.MovieDetailCat;
import com.example.netflix_android.Entities.MovieDetailMovie;
import com.example.netflix_android.GlobalVars;
import com.example.netflix_android.WebService.ApiHelper;
import com.example.netflix_android.WebService.MovieWebService;

import java.util.List;

import retrofit2.Call;
import retrofit2.Callback;
import retrofit2.Response;
import retrofit2.Retrofit;

public class MovieAPI {
    Retrofit retrofit;
    MovieWebService movieWebServiceAPI;

    public MovieAPI() {
        retrofit = ApiHelper.getRetrofit();
        movieWebServiceAPI = retrofit.create(MovieWebService.class);
    }

    // Existing methods
    public void fetchMoviesByQuery(String query, MutableLiveData<List<MovieDetailCat>> moviesListLiveData) {
        String token = GlobalVars.getTokenHeader();
        Call<List<MovieDetailCat>> call = movieWebServiceAPI.getMoviesByQuery(query, token);
        call.enqueue(new Callback<List<MovieDetailCat>>() {
            @Override
            public void onResponse(Call<List<MovieDetailCat>> call, Response<List<MovieDetailCat>> response) {
                if (response.isSuccessful()) {
                    moviesListLiveData.setValue(response.body());
                }
            }

            @Override
            public void onFailure(Call<List<MovieDetailCat>> call, Throwable t) {
                Log.e("fetch movies failed!!!", "Failure: " + t.getMessage());
            }
        });
    }

    public void getMovieById(String id, MutableLiveData<MovieDetailMovie> movie) {
        String token = GlobalVars.getTokenHeader();
        Call<MovieDetailMovie> call = movieWebServiceAPI.getMovieById(id, token);
        call.enqueue(new Callback<MovieDetailMovie>() {
            @Override
            public void onResponse(Call<MovieDetailMovie> call, Response<MovieDetailMovie> response) {
                if (response.isSuccessful()) {
                    movie.setValue(response.body());
                }
            }

            @Override
            public void onFailure(Call<MovieDetailMovie> call, Throwable t) {
                Log.e("get movie failed!!!", "Failure: " + t.getMessage());
            }
        });
    }

    public void fetchMoviesByCategory(MutableLiveData<List<HomePageMovieByCat>> moviesListLiveData) {
        String token = GlobalVars.getTokenHeader();
        Log.d("GlobalVars", "Token2: " + token);

        String userId = GlobalVars.getCurrentUserId();

        Call<List<HomePageMovieByCat>> call = movieWebServiceAPI.getMoviesByCategory(token, userId);
        call.enqueue(new Callback<List<HomePageMovieByCat>>() {
            @Override
            public void onResponse(Call<List<HomePageMovieByCat>> call, Response<List<HomePageMovieByCat>> response) {
                if (response.isSuccessful()) {
                    moviesListLiveData.setValue(response.body());
                }
            }

            @Override
            public void onFailure(Call<List<HomePageMovieByCat>> call, Throwable t) {
                Log.e("fetch movie failed!!!", "Failure: " + t.getMessage());
            }
        });
    }

    public void fetchAllMovies(MutableLiveData<List<Movie>> moviesListLiveData) {
        String token = GlobalVars.getTokenHeader();
        Call<List<Movie>> call = movieWebServiceAPI.getAllMovies(token);
        call.enqueue(new Callback<List<Movie>>() {
            @Override
            public void onResponse(Call<List<Movie>> call, Response<List<Movie>> response) {
                if (response.isSuccessful()) {
                    moviesListLiveData.setValue(response.body());

                }
            }

            @Override
            public void onFailure(Call<List<Movie>> call, Throwable t) {
                Log.e("fetch all movies failed", "Error: " + t.getMessage());
            }
        });
    }

    public void deleteMovie(String id, MutableLiveData<Integer> flag) {
        String token = GlobalVars.getTokenHeader();
        Call<Void> call = movieWebServiceAPI.deleteMovie(token, id);

        call.enqueue(new Callback<Void>() {
            @Override
            public void onResponse(Call<Void> call, Response<Void> response) {
                if (response.isSuccessful()) {
                    flag.setValue(1);
                } else {
                    flag.setValue(-1);
                }
            }

            @Override
            public void onFailure(Call<Void> call, Throwable t) {
                Log.e("delete movie failed", "Error: " + t.getMessage());
                flag.setValue(-1);
            }
        });
    }

    public void addMovie(Movie movie, MutableLiveData<Integer> flag) {
        String token = GlobalVars.getTokenHeader();

        Call<Void> call = movieWebServiceAPI.createMovie(token, movie);
        call.enqueue(new Callback<Void>() {
            @Override
            public void onResponse(Call<Void> call, Response<Void> response) {
                if (response.isSuccessful()) {
                    flag.setValue(1); // success
                } else {
                    flag.setValue(-1); // failure

                }
            }

            @Override

            public void onFailure(Call<Void> call, Throwable t) {
                Log.e("add movie failed", "Error: " + t.getMessage());
                flag.setValue(-1);
            }
        });
    }

    public void updateMovie(Movie movie, MutableLiveData<Integer> flag) {
        String token = GlobalVars.getTokenHeader();
        Call<Void> call = movieWebServiceAPI.updateMovie(token, movie.get_id(), movie);

        call.enqueue(new Callback<Void>() {
            @Override
            public void onResponse(Call<Void> call, Response<Void> response) {
                if (response.isSuccessful()) {
                    flag.setValue(1);
                } else {

                    flag.setValue(-1);
                }
            }

            @Override
            public void onFailure(Call<Void> call, Throwable t) {

                Log.e("update movie failed", "Error: " + t.getMessage());

                flag.setValue(-1);
            }
        });
    }

    public void getRecommendations(String id, MutableLiveData<List<MovieDetailCat>> list) {
        String token = GlobalVars.getTokenHeader();
        String userId = GlobalVars.getCurrentUserId();
        Call<List<MovieDetailCat>> call = movieWebServiceAPI.getRecommendations(id, token, userId);
        call.enqueue(new Callback<List<MovieDetailCat>>() {
            @Override
            public void onResponse(Call<List<MovieDetailCat>> call, Response<List<MovieDetailCat>> response) {
                if (response.isSuccessful()) {
                    list.setValue(response.body());
                }
            }

            @Override
            public void onFailure(Call<List<MovieDetailCat>> call, Throwable t) {
                Log.e("get recs failed!!!", "Failure: " + t.getMessage());
            }
        });
    }

    public void postRecommendations(String id, MutableLiveData<Integer> flag) {
        String token = GlobalVars.getTokenHeader();
        String userId = GlobalVars.getCurrentUserId();
        Call<Void> call = movieWebServiceAPI.postRecommendations(id, token, userId);
        call.enqueue(new Callback<Void>() {
            @Override
            public void onResponse(Call<Void> call, Response<Void> response) {
                if (response.isSuccessful()) {
                    flag.setValue(1);
                } else {
                    flag.setValue(-1);
                }
            }

            @Override
            public void onFailure(Call<Void> call, Throwable t) {
                flag.setValue(-1);
            }
        });

    }
}