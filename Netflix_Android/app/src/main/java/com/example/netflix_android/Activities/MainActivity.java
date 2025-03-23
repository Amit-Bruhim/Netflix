package com.example.netflix_android.Activities;

import android.content.Intent;
import android.os.Bundle;
import android.widget.Button;

import androidx.appcompat.app.AppCompatActivity;

import com.example.netflix_android.API.UserAPI;
import com.example.netflix_android.Entities.User;
import com.example.netflix_android.GlobalVars;
import com.example.netflix_android.ViewModels.LoginResponseViewModel;
import com.example.netflix_android.databinding.ActivityMainBinding;

public class MainActivity extends AppCompatActivity {

    // create binding variable
    private ActivityMainBinding binding;
    private LoginResponseViewModel loginResponseViewModel;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Initialize the binding
        binding = ActivityMainBinding.inflate(getLayoutInflater());
        // load the views in the layout, binding.getRoot() returns the activity layout
        setContentView(binding.getRoot());
        loginResponseViewModel = new LoginResponseViewModel();


        // navigate when clicking on "Log In" button
        // use the binding to access views
        Button btnLogin = binding.button1;

        String hardcodedUsername = "amit user";
        String hardcodedPassword = "123456!a";

        loginResponseViewModel.getValue().observe(this, loginResponse -> {
            if (loginResponse == 1) {
                // Navigate to HomePage
                Intent i = new Intent(this, HomePage.class);
                startActivity(i);
            } else if (loginResponse == -1) {
                loginResponseViewModel.getValue().setValue(0);
                // Handle login failure
                // You can show an error message or perform other actions here
            }
        });

        btnLogin.setOnClickListener(v -> {
//            User user = new User(hardcodedUsername, hardcodedPassword);
//            loginResponseViewModel.login(user);
            Intent i = new Intent(this, LogInForm.class);
            startActivity(i);

        });

        // navigate when clicking on "Join Now" button
        // use the binding to access views
        Button btnJoinNow = binding.button2;
        btnJoinNow.setOnClickListener(v -> {
            Intent i = new Intent(this, SignUpForm.class);
            startActivity(i);
        });
    }
}