package com.example.netflix_android.API;

import android.util.Log;

import androidx.lifecycle.MutableLiveData;

import com.example.netflix_android.Entities.LoginResponse;
import com.example.netflix_android.R;
import com.example.netflix_android.GlobalVars;
import com.example.netflix_android.Entities.User;
import com.example.netflix_android.WebService.ApiHelper;
import com.example.netflix_android.WebService.UserWebService;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;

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

    public void login(User userDetails, MutableLiveData<Integer> loginResponseLiveData) {

        // call the nodejs func "Create_Token"
        Call<LoginResponse> call = webServiceAPI.login(userDetails);
        // after getting the response activate this
        call.enqueue(new Callback<LoginResponse>() {
            @Override
            public void onResponse(Call<LoginResponse> call, Response<LoginResponse> response) {
                if(response.isSuccessful()) {
                    LoginResponse resBody = response.body();
                    GlobalVars.setIsAdmin(resBody.getAdmin());
                    GlobalVars.setToken(resBody.getToken());
                    Log.d("GlobalVars", "Token1: " + GlobalVars.getTokenHeader());
                    GlobalVars.setCurrentUserId(resBody.getUserId());
                    loginResponseLiveData.setValue(1);

                }
                else{
                    loginResponseLiveData.setValue(-1);
                    ApiHelper.showToast("Username/Password is incorrect");
                }



            }

            // if failed to get response
            @Override
            public void onFailure(Call<LoginResponse> call, Throwable t) {
                ApiHelper.showToast("Failed to connect to the server");
                Log.e("LoginFailure", "Failure: " + t.getMessage());            }
        });




    }
}
