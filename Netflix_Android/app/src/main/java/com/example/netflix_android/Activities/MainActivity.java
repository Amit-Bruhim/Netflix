package com.example.netflix_android.Activities;

import android.content.Intent;
import android.os.Bundle;
import android.widget.Button;

import androidx.appcompat.app.AppCompatActivity;

import com.example.netflix_android.API.UserAPI;
import com.example.netflix_android.Entities.User;
import com.example.netflix_android.databinding.ActivityMainBinding;

public class MainActivity extends AppCompatActivity {

    // create binding variable
    private ActivityMainBinding binding;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Initialize the binding
        binding = ActivityMainBinding.inflate(getLayoutInflater());
        // load the views in the layout, binding.getRoot() returns the activity layout
        setContentView(binding.getRoot());


        // navigate when clicking on "Log In" button
        // use the binding to access views
        Button btnLogin = binding.button1;

        UserAPI userAPI = new UserAPI();
        
        btnLogin.setOnClickListener(v -> {
            // chnage
            Intent i = new Intent(this, HomePage.class);
            startActivity(i);
//            User user = new User("amit user", "123456!a");
//            userAPI.login(user);
        });

        // navigate when clicking on "Join Now" button
        // use the binding to access views
        Button btnJoinNow = binding.button2;;
        btnJoinNow.setOnClickListener(v -> {
            Intent i = new Intent(this, SignUpForm.class);
            startActivity(i);
        });
    }
}