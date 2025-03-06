package com.example.netflix_android.Activities;

import android.os.Bundle;

import androidx.appcompat.app.AppCompatActivity;

import com.example.netflix_android.databinding.ActivityAdminPageBinding;

public class AdminPage extends AppCompatActivity {

    // create binding variable
    private ActivityAdminPageBinding binding;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Initialize the binding
        binding = ActivityAdminPageBinding.inflate(getLayoutInflater());
        // load the views in the layout, binding.getRoot() returns the activity layout
        setContentView(binding.getRoot());
    }
}