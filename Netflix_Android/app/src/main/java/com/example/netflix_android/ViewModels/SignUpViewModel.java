package com.example.netflix_android.ViewModels;

import androidx.lifecycle.MutableLiveData;

import com.example.netflix_android.API.UserAPI;
import com.example.netflix_android.requests_and_responses.RegisterRequest;

public class SignUpViewModel {
    private MutableLiveData<Integer> signUpResponseLiveData;
    private UserAPI userAPI;

    public SignUpViewModel() {
        userAPI = new UserAPI();
        signUpResponseLiveData = new MutableLiveData<>(0);
    }

    public MutableLiveData<Integer> getValue() {
        if (signUpResponseLiveData == null) {
            signUpResponseLiveData = new MutableLiveData<>(0);
        }
        return signUpResponseLiveData;

    }
    public void register(RegisterRequest registerRequest) {
        userAPI.register(registerRequest, signUpResponseLiveData);
    }
}
