package com.example.netflix_android.WebService;

import com.example.netflix_android.Entities.HomePageMovieByCat;

import java.util.List;

import retrofit2.Call;
import retrofit2.http.GET;

public interface MovieWebService {
    @GET("movies")
    Call<List<HomePageMovieByCat>> getMoviesByCategory();
}
