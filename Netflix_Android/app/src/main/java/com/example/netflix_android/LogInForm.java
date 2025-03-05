package com.example.netflix_android;

import android.content.Intent;
import android.os.Bundle;
import android.widget.Button;
import android.widget.ImageView;

import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

import com.example.netflix_android.databinding.ActivityLogInFormBinding;
import com.example.netflix_android.databinding.ActivityMainBinding;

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

        // sign up button
        Button btnSignUp = binding.button2;
        btnSignUp.setOnClickListener(v -> {
            Intent i = new Intent(this, SignUpForm.class);
            startActivity(i);
        });

    }
}