package com.example.netflix_android.WebService;

import com.example.netflix_android.Entities.LoginResponse;
import com.example.netflix_android.Entities.User;
import com.example.netflix_android.requests_and_responses.requests.RegisterRequest;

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

    // when getting "tokens" after baseUrl, in a post request, go to nodejs Create_Token func
    @POST("tokens")
    Call<LoginResponse> login(@Body User userDetails);

    @POST("users")
    Call<RegisterResponse> register(@Body RegisterRequest registerRequest);

}
