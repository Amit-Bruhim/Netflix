package com.example.netflix_android.Activities;

import android.os.Bundle;

import androidx.appcompat.app.AppCompatActivity;

import com.example.netflix_android.databinding.ActivityHomePageBinding;

public class HomePage extends AppCompatActivity {

    // create binding variable
    private ActivityHomePageBinding binding;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Initialize the binding
        binding = ActivityHomePageBinding.inflate(getLayoutInflater());
        // load the views in the layout, binding.getRoot() returns the activity layout
        setContentView(binding.getRoot());
    }
}