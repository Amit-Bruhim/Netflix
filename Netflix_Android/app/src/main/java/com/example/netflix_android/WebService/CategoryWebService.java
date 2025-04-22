package com.example.netflix_android.WebService;

import com.example.netflix_android.Entities.Category;
import com.example.netflix_android.Entities.HomePageMovieByCat;

import java.util.List;

import retrofit2.Call;
import retrofit2.http.Body;
import retrofit2.http.DELETE;
import retrofit2.http.GET;
import retrofit2.http.Header;
import retrofit2.http.PATCH;
import retrofit2.http.POST;
import retrofit2.http.Path;

public interface CategoryWebService {
    @GET("categories")
    Call<List<Category>> getCategories(@Header("Authorization") String authorization);



    @PATCH("categories/{id}")
    Call<Void> updateCategory(
            @Header("Authorization") String authorization,
            @Path("id") String categoryId,
            @Body Category updatedCategory
    );



    @POST("categories")
    Call<Void> addCategory(
            @Header("Authorization") String authorization,
            @Body Category newCategory
    );

    @DELETE("categories/{id}")
    Call<Void> deleteCategory(
            @Header("Authorization") String authorization,
            @Path("id") String categoryId
    );}