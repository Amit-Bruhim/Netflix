package com.example.netflix_android.Activities;

import android.os.Bundle;
import android.util.Log;

import androidx.appcompat.app.AppCompatActivity;
import androidx.lifecycle.ViewModelProvider;
import androidx.recyclerview.widget.LinearLayoutManager;

import com.example.netflix_android.ViewModels.CategoryDetailViewModel;
import com.example.netflix_android.adapters.CategoryAdapter;
import com.example.netflix_android.adapters.MovieAdapter;
import com.example.netflix_android.databinding.ActivityCategoryDetailBinding;
import com.example.netflix_android.Entities.HomePageMovieByCat;

import java.util.ArrayList;

public class CategoryDetail extends AppCompatActivity {
    private ActivityCategoryDetailBinding binding;
    private CategoryDetailViewModel viewModel;
    private  MovieAdapter movieAdapter;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        binding = ActivityCategoryDetailBinding.inflate(getLayoutInflater());
        setContentView(binding.getRoot());

        viewModel = new ViewModelProvider(this).get(CategoryDetailViewModel.class);

        String categoryId = getIntent().getStringExtra("CATEGORY_ID");
        if (categoryId == null) {
            Log.e("CategoryDetail", "Category ID is missing");
            finish();
            return;
        }

        movieAdapter = new MovieAdapter(this, new ArrayList<>());
        binding.recyclerView.setLayoutManager(new LinearLayoutManager(this, LinearLayoutManager.HORIZONTAL, false));
        binding.recyclerView.setAdapter(movieAdapter);

        viewModel.fetchMoviesByCategory(categoryId);

        viewModel.getCategoryLiveData().observe(this, category -> {
            if (category != null) {
                binding.categoryTitle.setText(category.getCat_name());
                movieAdapter.setData(category.getMovies());
            }
        });
    }
}
