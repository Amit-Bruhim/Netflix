package com.example.netflix_android.WebService;

import com.example.netflix_android.Entities.User;

import java.util.List;

import retrofit2.Call;
import retrofit2.http.Body;
import retrofit2.http.DELETE;
import retrofit2.http.GET;
import retrofit2.http.Header;
import retrofit2.http.PATCH;
import retrofit2.http.POST;
import retrofit2.http.Path;


public interface UserWebService {

    @POST("tokens")
    Call<String> login(@Body User userDetails);
}
