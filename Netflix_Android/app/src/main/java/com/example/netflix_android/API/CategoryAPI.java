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

import kotlin.jvm.internal.markers.KMutableIterable;
import retrofit2.Call;
import retrofit2.Callback;
import retrofit2.Response;
import retrofit2.Retrofit;

public class CategoryAPI {
    Retrofit retrofit;
    CategoryWebService categoryWebServiceAPI;

    public CategoryAPI() {
        retrofit = ApiHelper.getRetrofit();
        categoryWebServiceAPI = retrofit.create(CategoryWebService.class);
    }


    public void fetchCategories(MutableLiveData<List<Category>> categoriesListLiveData) {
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

    public void updateCategory(Category cat, MutableLiveData<Integer> flag) {
        String token = GlobalVars.getTokenHeader();
        Call<Void> call = categoryWebServiceAPI.updateCategory(token, cat.get_id(), cat);
        call.enqueue(new Callback<Void>() {
            @Override
            public void onResponse(Call<Void> call, Response<Void> response) {
                if (response.isSuccessful()){
                    flag.setValue(1);

                }else flag.setValue(-1);
            }

            @Override
            public void onFailure(Call<Void> call, Throwable t) {
                Log.e("update categories failed!!!", "Failure: " + t.getMessage());

            }
        });
    }

    public void addCategory(Category cat, MutableLiveData<Integer> flag) {
        String token = GlobalVars.getTokenHeader();
        Call<Void> call = categoryWebServiceAPI.addCategory(token, cat);
        call.enqueue(new Callback<Void>() {
            @Override
            public void onResponse(Call<Void> call, Response<Void> response) {
                if (response.isSuccessful()) {
                    flag.setValue(1);
                } else {
                    flag.setValue(-1);
                    Log.e("addCategory", "Failed: code " + response.code());
                }
            }

            @Override
            public void onFailure(Call<Void> call, Throwable t) {
                flag.setValue(-1);
                Log.e("addCategory", "Error: " + t.getMessage());
            }
        });
    }

    public void deleteCategory(Category cat, MutableLiveData<Integer> flag) {
        String token = GlobalVars.getTokenHeader();
        Call<Void> call = categoryWebServiceAPI.deleteCategory(token, cat.get_id());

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