package com.example.netflix_android;

import android.os.Bundle;

import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

import com.example.netflix_android.databinding.ActivityMainBinding;
import com.example.netflix_android.databinding.ActivityMovieDetailsBinding;

public class MovieDetails extends AppCompatActivity {

    // create binding variable
    private ActivityMovieDetailsBinding binding;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Initialize the binding
        binding = ActivityMovieDetailsBinding.inflate(getLayoutInflater());
        // load the views in the layout, binding.getRoot() returns the activity layout
        setContentView(binding.getRoot());
    }
}