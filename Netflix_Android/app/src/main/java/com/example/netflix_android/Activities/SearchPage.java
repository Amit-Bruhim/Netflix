package com.example.netflix_android.Activities;

import android.os.Bundle;
import android.util.Log;

import androidx.appcompat.app.AppCompatActivity;

import com.example.netflix_android.databinding.ActivitySearchPageBinding;

public class SearchPage extends AppCompatActivity {

    // create binding variable
    private ActivitySearchPageBinding binding;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Initialize the binding
        binding = ActivitySearchPageBinding.inflate(getLayoutInflater());
        // load the views in the layout, binding.getRoot() returns the activity layout
        setContentView(binding.getRoot());

        String query = getIntent().getStringExtra("query");
        Log.d("SearchQuery", "Query received: " + query);
    }
}