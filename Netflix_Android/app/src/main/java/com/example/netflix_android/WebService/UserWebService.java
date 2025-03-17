package com.example.netflix_android.WebService;

import com.example.netflix_android.Entities.LoginResponse;
import com.example.netflix_android.Entities.User;
import com.example.netflix_android.requests_and_responses.RegisterRequest;

import retrofit2.Call;
import retrofit2.http.Body;
import retrofit2.http.POST;


public interface UserWebService {

    // when getting "tokens" after baseUrl, in a post request, go to nodejs Create_Token func
    @POST("tokens")
    Call<LoginResponse> login(@Body User userDetails);

    @POST("users")
    Call<Void> register(@Body RegisterRequest registerRequest);

}
