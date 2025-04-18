package com.example.netflix_android.API;

import android.util.Log;

import com.example.netflix_android.Entities.HomePageMovieByCat;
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
import androidx.lifecycle.MutableLiveData;

public class MovieAPI {
    Retrofit retrofit;
    MovieWebService movieWebServiceAPI;

    public MovieAPI() {
        retrofit = ApiHelper.getRetrofit();
        movieWebServiceAPI = retrofit.create(MovieWebService.class);
    }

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

    public void fetchMoviesByCategory(MutableLiveData<List<HomePageMovieByCat>> moviesListLiveData) {
        String token = GlobalVars.getTokenHeader();
        Log.d("GlobalVars", "Token2: " + GlobalVars.getTokenHeader());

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

    public void getMovieById(String id, MutableLiveData<MovieDetailMovie> movie){
        String token = GlobalVars.getTokenHeader();
        Call<MovieDetailMovie> call = movieWebServiceAPI.getMovieById(id,token);
        call.enqueue(new Callback<MovieDetailMovie>() {
            @Override
            public void onResponse(Call<MovieDetailMovie> call, Response<MovieDetailMovie> response) {
                if(response.isSuccessful()){
                    movie.setValue(response.body());
                }
            }

            @Override
            public void onFailure(Call<MovieDetailMovie> call, Throwable t) {
                Log.e("get movie failed!!!", "Failure: " + t.getMessage());
            }
        });

    }
    public void getRecommendations(String id, MutableLiveData<List<MovieDetailCat>> list){
        String token = GlobalVars.getTokenHeader();
        String userId = GlobalVars.getCurrentUserId();
        Call<List<MovieDetailCat>> call = movieWebServiceAPI.getRecommendations(id,token,userId);
        call.enqueue(new Callback<List<MovieDetailCat>>() {
            @Override
            public void onResponse(Call<List<MovieDetailCat>> call, Response<List<MovieDetailCat>> response) {
                if(response.isSuccessful()){
                    list.setValue(response.body());
                }
            }

            @Override
            public void onFailure(Call<List<MovieDetailCat>> call, Throwable t) {
                Log.e("get recs failed!!!", "Failure: " + t.getMessage());
            }
        });
    }
    public void postRecommendations(String id, MutableLiveData<Integer> flag){
        String token = GlobalVars.getTokenHeader();
        String userId = GlobalVars.getCurrentUserId();
        Call<Void> call = movieWebServiceAPI.postRecommendations(id,token,userId);
        call.enqueue(new Callback<Void>() {
            @Override
            public void onResponse(Call<Void> call, Response<Void> response) {
                if(response.isSuccessful()){
                    flag.setValue(1);
                }
                else{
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
