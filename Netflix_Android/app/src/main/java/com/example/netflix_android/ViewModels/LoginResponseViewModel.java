package com.example.netflix_android.ViewModels;

import androidx.lifecycle.MutableLiveData;
import androidx.lifecycle.ViewModel;

import com.example.netflix_android.API.MovieAPI;
import com.example.netflix_android.API.UserAPI;
import com.example.netflix_android.Entities.HomePageMovieByCat;
import com.example.netflix_android.Entities.User;

import java.util.List;

public class LoginResponseViewModel extends ViewModel {
    private MutableLiveData<Integer> loginResponseLiveData;
    private UserAPI userAPI;
    public LoginResponseViewModel() {
        userAPI = new UserAPI();
        loginResponseLiveData = new MutableLiveData<>(0);
    }
    public MutableLiveData<Integer> getValue() {
        if (loginResponseLiveData == null) {
            loginResponseLiveData = new MutableLiveData<>(0);
        }
        return loginResponseLiveData;
    }
    public void login(User user) {
        userAPI.login(user, loginResponseLiveData);
    }
}
