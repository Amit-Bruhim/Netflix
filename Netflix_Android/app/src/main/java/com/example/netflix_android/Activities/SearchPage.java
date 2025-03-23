package com.example.netflix_android.Activities;

import android.os.Bundle;
import android.util.Log;

import androidx.appcompat.app.AppCompatActivity;
import androidx.lifecycle.ViewModelProvider;
import androidx.recyclerview.widget.LinearLayoutManager;

import com.example.netflix_android.ViewModels.MoviesListViewModel;
import com.example.netflix_android.adapters.MovieAdapter;
import com.example.netflix_android.databinding.ActivitySearchPageBinding;

import java.util.ArrayList;

public class SearchPage extends AppCompatActivity {
    private ActivitySearchPageBinding binding;
    private MoviesListViewModel viewModel;
    private  MovieAdapter movieAdapter;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        binding = ActivitySearchPageBinding.inflate(getLayoutInflater());
        setContentView(binding.getRoot());

        viewModel = new ViewModelProvider(this).get(MoviesListViewModel.class);

        String query = getIntent().getStringExtra("query");
        if (query == null) {
            Log.e("query", "Query is missing");
            finish();
            return;
        }

        movieAdapter = new MovieAdapter(this, new ArrayList<>());
        binding.recyclerView.setLayoutManager(new LinearLayoutManager(this, LinearLayoutManager.VERTICAL, false));
        binding.recyclerView.setAdapter(movieAdapter);
        binding.categoryTitle.setText("Search results for: " + query);


        viewModel.fetchMoviesByQuery(query);

        viewModel.getMoviesListLiveData().observe(this, list -> {
            if (list != null) {
                movieAdapter.setData(list);
            }
        });
    }
}
