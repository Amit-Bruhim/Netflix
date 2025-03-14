package com.example.netflix_android.Activities;

import android.content.Intent;
import android.os.Bundle;
import android.widget.Button;
import android.widget.ImageView;

import androidx.appcompat.app.AppCompatActivity;

import com.example.netflix_android.API.UserAPI;
import com.example.netflix_android.Entities.User;
import com.example.netflix_android.GlobalVars;
import com.example.netflix_android.databinding.ActivityLogInFormBinding;

public class LogInForm extends AppCompatActivity {

    // create binding variable
    private ActivityLogInFormBinding binding;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Initialize the binding
        binding = ActivityLogInFormBinding.inflate(getLayoutInflater());
        // load the views in the layout, binding.getRoot() returns the activity layout
        setContentView(binding.getRoot());

        // navigate back button
        ImageView btnBack = binding.backButton1;
        btnBack.setOnClickListener(v -> {
            Intent i = new Intent(this, MainActivity.class);
            startActivity(i);
        });

        // log in button
        Button btnLogIn = binding.button1;
        btnLogIn.setOnClickListener(v -> {
            // create a user to try to vertify
            User user = new User(binding.editText1.getText().toString(),
                                 binding.editText2.getText().toString());
            UserAPI userAPI = new UserAPI();
            // activate the function to create a token and login
//            userAPI.login(user, );
            // check if logged in successfully
            if (GlobalVars.isLogged()){
                // navigate to HomePage
                Intent i = new Intent(this, HomePage.class);
                startActivity(i);
            }
        });

        // sign up button
        Button btnSignUp = binding.button2;
        btnSignUp.setOnClickListener(v -> {
            Intent i = new Intent(this, SignUpForm.class);
            startActivity(i);
        });

    }
}