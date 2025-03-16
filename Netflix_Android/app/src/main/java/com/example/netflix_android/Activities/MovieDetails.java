package com.example.netflix_android.Activities;

import android.os.Bundle;
import android.util.Log;

import androidx.appcompat.app.AppCompatActivity;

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

        // Get the movie ID from the intent
        String movieId = getIntent().getStringExtra("movieId");
        if (movieId != null) {
            Log.d("MovieDetails", "Received movieId: " + movieId);
        } else {
            Log.e("MovieDetails", "No movieId received!");
        }
    }
}