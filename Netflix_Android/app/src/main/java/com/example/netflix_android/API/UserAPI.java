package com.example.netflix_android.API;

import android.util.Log;

import androidx.lifecycle.MutableLiveData;

import com.example.netflix_android.Entities.LoginResponse;
import com.example.netflix_android.R;
import com.example.netflix_android.GlobalVars;
import com.example.netflix_android.Entities.User;
import com.example.netflix_android.WebService.ApiHelper;
import com.example.netflix_android.WebService.UserWebService;
import com.example.netflix_android.requests_and_responses.RegisterRequest;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;

import java.io.IOException;
import java.util.List;

import retrofit2.Callback;
import retrofit2.Response;
import retrofit2.converter.gson.GsonConverterFactory;

import retrofit2.Call;
import retrofit2.Retrofit;

public class UserAPI {

    Retrofit retrofit;
    UserWebService webServiceAPI;

    public UserAPI() {
        retrofit = ApiHelper.getRetrofit();
        // choose the retrofit to parse objects of type UserWebService
        webServiceAPI = retrofit.create(UserWebService.class);
    }

    public void getUserDetails(String userID){
        Call<User> call = webServiceAPI.getUserDetails(userID, GlobalVars.getTokenHeader());
        call.enqueue(new Callback<User>() {
            @Override
            public void onResponse(Call<User> call, Response<User> response) {
                if (response.isSuccessful()) {
                    User user = response.body();
                    GlobalVars.setCurrentUser(user);
                    Log.d("UserAPI", "User details retrieved successfully");
                } else {
                    Log.e("UserAPI", "Failed to retrieve user details");
                }
            }

            @Override
            public void onFailure(Call<User> call, Throwable t) {
                Log.e("UserAPI", "Failed to connect to get user details: " + t.getMessage());
            }
        });
    }

    public void login(User userDetails, MutableLiveData<Integer> loginResponseLiveData) {

        // call the nodejs func "Create_Token"
        Call<LoginResponse> call = webServiceAPI.login(userDetails);
        // after getting the response activate this
        call.enqueue(new Callback<LoginResponse>() {
            @Override
            public void onResponse(Call<LoginResponse> call, Response<LoginResponse> response) {
                if (response.isSuccessful()) {
                    LoginResponse resBody = response.body();
                    GlobalVars.setIsAdmin(resBody.getAdmin());
                    GlobalVars.setToken(resBody.getToken());
                    getUserDetails(resBody.getUserId());
                    Log.d("GlobalVars", "Token1: " + GlobalVars.getTokenHeader());
                    GlobalVars.setCurrentUserId(resBody.getUserId());
                    loginResponseLiveData.setValue(1);

                } else {
                    loginResponseLiveData.setValue(-1);
                    ApiHelper.showToast("Username/Password is incorrect");
                }

            }

            // if failed to get response
            @Override
            public void onFailure(Call<LoginResponse> call, Throwable t) {
                ApiHelper.showToast("Failed to connect to the server");
                Log.e("LoginFailure", "Failure: " + t.getMessage());
            }
        });
    }

    public void register(RegisterRequest registerRequest, MutableLiveData<Integer> signUpResponseLiveData) {
        Call<Void> call = webServiceAPI.register(registerRequest);
        call.enqueue(new Callback<Void>() {
            @Override
            public void onResponse(Call<Void> call, Response<Void> response) {
                if (response.isSuccessful()) {
                    ApiHelper.showToast("Welcome to Netflix!");

                    signUpResponseLiveData.setValue(1); // Success
                } else {
                    try {
                        String errorBody = response.errorBody().string(); // Extract the error message
                        Log.e("SignUpError", "Error message: " + errorBody); // Log the actual error message
                    } catch (IOException e) {
                        Log.e("SignUpError", "Error reading error body: " + e.getMessage());
                    }
                    ApiHelper.showToast("There was an error with your registration.\n" +
                            "Please make sure all fields are correct and try again.");
                    signUpResponseLiveData.setValue(-1); // Failure
                }
            }

            @Override
            public void onFailure(Call<Void> call, Throwable t) {
                ApiHelper.showToast("Failed to connect to the server");
            }
        });
    }
}
