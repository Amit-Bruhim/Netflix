package com.example.netflix_android.Activities;

import android.content.Intent;
import android.os.Bundle;
import android.widget.ImageView;

import androidx.appcompat.app.AppCompatActivity;

import com.example.netflix_android.R;
import com.example.netflix_android.databinding.ActivityMoviesAdminPageBinding;

public class MoviesAdminPage extends AppCompatActivity {

    private ActivityMoviesAdminPageBinding binding;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        binding = ActivityMoviesAdminPageBinding.inflate(getLayoutInflater());
        setContentView(binding.getRoot());

        ImageView btnBack = findViewById(R.id.backButton);
        btnBack.setOnClickListener(v -> finish());

      // Navigate to AddMovieActivity
        binding.btnAddMovie.setOnClickListener(v -> {
            Intent intent = new Intent(this, AddMovieActivity.class);
            startActivity(intent);
        });


        // Navigate to ChangeMovieActivity
        binding.btnChangeMovie.setOnClickListener(v -> {
            Intent intent = new Intent(this, ChangeMovieActivity.class);
            startActivity(intent);
        });

        // Navigate to DeleteMovieActivity
        binding.btnDeleteMovie.setOnClickListener(v -> {
            Intent intent = new Intent(this, DeleteMovieActivity.class);
            startActivity(intent);
        });
    }
}