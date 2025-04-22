package com.example.netflix_android.Activities;

import android.os.Bundle;
import android.util.Log;

import androidx.appcompat.app.AppCompatActivity;
import androidx.fragment.app.FragmentTransaction;
import androidx.lifecycle.ViewModelProvider;
import androidx.recyclerview.widget.LinearLayoutManager;

import com.example.netflix_android.R;
import com.example.netflix_android.ViewModels.MovieByCatListViewModel;
import com.example.netflix_android.adapters.MovieAdapter;
import com.example.netflix_android.databinding.ActivitySearchPageBinding;
import com.example.netflix_android.fragments.main_menu_fragment;

import java.util.ArrayList;

public class SearchPage extends AppCompatActivity {
    private ActivitySearchPageBinding binding;
    private MovieByCatListViewModel viewModel;
    private  MovieAdapter movieAdapter;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Add the fragment dynamically to the container (header_container)
        if (savedInstanceState == null) {
            main_menu_fragment headerFragment = new main_menu_fragment();
            FragmentTransaction transaction = getSupportFragmentManager().beginTransaction();
            transaction.replace(R.id.header_container, headerFragment); // Replace the container with the fragment
            transaction.commit();
        }
        binding = ActivitySearchPageBinding.inflate(getLayoutInflater());
        setContentView(binding.getRoot());

        viewModel = new ViewModelProvider(this).get(MovieByCatListViewModel.class);

        String query = getIntent().getStringExtra("query");
        if (query == null) {
            Log.e("query", "Query is missing");
            finish();
            return;
        }

        movieAdapter = new MovieAdapter(this, new ArrayList<>());
        binding.recyclerView.setLayoutManager(new LinearLayoutManager(this, LinearLayoutManager.VERTICAL, false));
        binding.recyclerView.setClipToPadding(false);
        binding.recyclerView.setPadding(0, 0, 0, 0);
        binding.recyclerView.setAdapter(movieAdapter);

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
