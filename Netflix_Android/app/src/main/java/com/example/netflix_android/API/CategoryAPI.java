package com.example.netflix_android.API;

import android.util.Log;

import androidx.lifecycle.MutableLiveData;

import com.example.netflix_android.Entities.Category;
import com.example.netflix_android.Entities.HomePageMovieByCat;
import com.example.netflix_android.GlobalVars;
import com.example.netflix_android.WebService.ApiHelper;
import com.example.netflix_android.WebService.CategoryWebService;
import com.example.netflix_android.WebService.MovieWebService;

import java.util.List;

import retrofit2.Call;
import retrofit2.Callback;
import retrofit2.Response;
import retrofit2.Retrofit;

public class CategoryAPI {
    Retrofit retrofit;
    CategoryWebService categoryWebServiceAPI;

    public CategoryAPI(){
        retrofit = ApiHelper.getRetrofit();
        categoryWebServiceAPI = retrofit.create(CategoryWebService.class);
    }

    public void fetchMoviesByCategory(String categoryId, MutableLiveData<HomePageMovieByCat> categoryLiveData) {
        String token = GlobalVars.getTokenHeader();
        Call<List<HomePageMovieByCat>> call = categoryWebServiceAPI.getMoviesByCategory(categoryId, token);

        call.enqueue(new Callback<List<HomePageMovieByCat>>() {
            @Override
            public void onResponse(Call<List<HomePageMovieByCat>> call, Response<List<HomePageMovieByCat>> response) {
                if (response.isSuccessful() && response.body() != null) {
                    categoryLiveData.setValue(response.body());
                }
            }

            @Override
            public void onFailure(Call<List<HomePageMovieByCat>> call, Throwable t) {
                Log.e("API_ERROR", "Failed to fetch category movies", t);
            }
        });
    }


    public void fetchCategories(MutableLiveData<List<Category>> categoriesListLiveData){
        String token = GlobalVars.getTokenHeader();
        Call<List<Category>> call = categoryWebServiceAPI.getCategories(token);
        call.enqueue(new Callback<List<Category>>() {
            @Override
            public void onResponse(Call<List<Category>> call, Response<List<Category>> response) {
                if (response.isSuccessful()) {
                    categoriesListLiveData.setValue(response.body());
                }
            }

            @Override
            public void onFailure(Call<List<Category>> call, Throwable t) {
                Log.e("fetch categories failed!!!", "Failure: " + t.getMessage());
            }
        });
    }
}
