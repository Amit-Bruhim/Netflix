package com.example.netflix_android.WebService;

import com.example.netflix_android.Entities.Category;
import com.example.netflix_android.Entities.HomePageMovieByCat;

import java.util.List;

import retrofit2.Call;
import retrofit2.http.GET;
import retrofit2.http.Header;
import retrofit2.http.Path;

public interface CategoryWebService {
    @GET("categories")
    Call<List<Category>> getCategories(@Header("Authorization") String authorization);

    @GET("api/movies/search/{query}")
    Call<List<HomePageMovieByCat>> getMoviesByCategory(@Path("query") String query, @Header("Authorization") String authorization);

}
