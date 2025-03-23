package com.example.netflix_android.Activities;

import android.content.Intent;
import android.os.Bundle;
import android.widget.Button;
import android.widget.ImageView;

import androidx.appcompat.app.AppCompatActivity;

import com.example.netflix_android.API.UserAPI;
import com.example.netflix_android.Entities.User;
import com.example.netflix_android.GlobalVars;
import com.example.netflix_android.ViewModels.LoginResponseViewModel;
import com.example.netflix_android.databinding.ActivityLogInFormBinding;

public class LogInForm extends AppCompatActivity {

    // create binding variable
    private ActivityLogInFormBinding binding;
    private LoginResponseViewModel loginResponseViewModel;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Initialize the binding
        binding = ActivityLogInFormBinding.inflate(getLayoutInflater());
        // load the views in the layout, binding.getRoot() returns the activity layout
        setContentView(binding.getRoot());
        loginResponseViewModel = new LoginResponseViewModel();

        // navigate back button
        ImageView btnBack = binding.backButton1;
        btnBack.setOnClickListener(v -> {
            Intent i = new Intent(this, MainActivity.class);
            startActivity(i);
        });

        // log in button
        Button btnLogIn = binding.button1;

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

        btnLogIn.setOnClickListener(v -> {
            // create a user to try to verify
            User user = new User(binding.editText1.getText().toString(),
                                 binding.editText2.getText().toString());
            // activate the function to create a token and login
            loginResponseViewModel.login(user);
        });

        // sign up button
        Button btnSignUp = binding.button2;
        btnSignUp.setOnClickListener(v -> {
            Intent i = new Intent(this, SignUpForm.class);
            startActivity(i);
        });

    }
}