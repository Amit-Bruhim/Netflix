package com.example.netflix_android.Activities;

import android.content.Intent;
import android.os.Bundle;
import android.widget.Button;
import android.widget.ImageView;

import androidx.appcompat.app.AppCompatActivity;

import com.example.netflix_android.ViewModels.SignUpViewModel;
import com.example.netflix_android.databinding.ActivitySignUpFormBinding;
import com.example.netflix_android.requests_and_responses.RegisterRequest;

public class SignUpForm extends AppCompatActivity {

    // create binding variable
    private ActivitySignUpFormBinding binding;
    private SignUpViewModel signUpViewModel;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Initialize the binding
        binding = ActivitySignUpFormBinding.inflate(getLayoutInflater());
        // load the views in the layout, binding.getRoot() returns the activity layout
        setContentView(binding.getRoot());
        SignUpViewModel signUpViewModel = new SignUpViewModel();

        // navigate back button
        ImageView btnBack = binding.backButton1;
        btnBack.setOnClickListener(v -> {
            Intent i = new Intent(this, MainActivity.class);
            startActivity(i);
        });

        Button btnSignUp = binding.button;
        signUpViewModel.getValue().observe(this, signUpResponse -> {
            if (signUpResponse == 1) {
                // Navigate to log in
                Intent i = new Intent(this, LogInForm.class);
                startActivity(i);
            } else if (signUpResponse == -1) {
                signUpViewModel.getValue().setValue(0);
            }
        });

        btnSignUp.setOnClickListener(v -> {
            RegisterRequest registerRequest = new RegisterRequest(
                    binding.editText8.getText().toString(),
                    binding.editText2.getText().toString(),
                    binding.editText4.getText().toString(),
                    binding.editText6.getText().toString()
            );
            signUpViewModel.register(registerRequest);
        });
    }
}

