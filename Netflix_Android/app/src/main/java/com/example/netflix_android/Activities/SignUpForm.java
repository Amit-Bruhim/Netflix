package com.example.netflix_android.Activities;

import android.content.Intent;
import android.os.Bundle;
import android.widget.ImageView;

import androidx.appcompat.app.AppCompatActivity;

import com.example.netflix_android.databinding.ActivitySignUpFormBinding;

public class SignUpForm extends AppCompatActivity {

    // create binding variable
    private ActivitySignUpFormBinding binding;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Initialize the binding
        binding = ActivitySignUpFormBinding.inflate(getLayoutInflater());
        // load the views in the layout, binding.getRoot() returns the activity layout
        setContentView(binding.getRoot());

        // navigate back button
        ImageView btnBack = binding.backButton1;
        btnBack.setOnClickListener(v -> {
            Intent i = new Intent(this, MainActivity.class);
            startActivity(i);
        });
    }
}