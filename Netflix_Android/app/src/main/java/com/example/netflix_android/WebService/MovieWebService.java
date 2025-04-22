package com.example.netflix_android.WebService;

import com.example.netflix_android.Entities.HomePageMovieByCat;
import com.example.netflix_android.Entities.Movie;
import com.example.netflix_android.Entities.MovieDetailCat;
import com.example.netflix_android.Entities.MovieDetailMovie;

import java.util.List;

import retrofit2.Call;
import retrofit2.http.Body;
import retrofit2.http.DELETE;
import retrofit2.http.GET;
import retrofit2.http.Header;
import retrofit2.http.POST;

import retrofit2.http.PUT;

import retrofit2.http.Path;

public interface MovieWebService {
    @GET("movies")
    Call<List<HomePageMovieByCat>> getMoviesByCategory(@Header("Authorization") String authorization,
                                                       @Header("user") String userId);

    @GET("movies/search/{query}")
    Call<List<MovieDetailCat>> getMoviesByQuery(@Path("query") String query,
                                                @Header("Authorization") String authorization);


    @GET("movies/getAll")
    Call<List<Movie>> getAllMovies(@Header("Authorization") String token);

    @DELETE("movies/{id}")
    Call<Void> deleteMovie(@Header("Authorization") String token, @Path("id") String id);

    @POST("movies")
    Call<Void> createMovie(@Header("Authorization") String token, @Body Movie movie);

    @PUT("movies/{id}")
    Call<Void> updateMovie(
            @Header("Authorization") String token,
            @Path("id") String movieId,
            @Body Movie movie
    );

    @GET("movies/{id}")
    Call<MovieDetailMovie> getMovieById(@Path("id") String id, @Header("Authorization") String authorization);

    @POST("movies/{id}/recommend")
    Call<Void> postRecommendations(@Path("id") String id, @Header("Authorization") String authorization,@Header("User")String userId);

    @GET("movies/{id}/recommend")
    Call<List<MovieDetailCat>> getRecommendations(@Path("id") String id, @Header("Authorization") String authorization,@Header("User")String userId);

}