package com.example.netflix_android.Activities;

import android.os.Bundle;
import android.util.Log;

import androidx.appcompat.app.AppCompatActivity;
import androidx.fragment.app.FragmentTransaction;
import androidx.lifecycle.ViewModelProvider;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import com.example.netflix_android.Entities.HomePageMovieByCat;
import com.example.netflix_android.Entities.MovieDetailCat;
import com.example.netflix_android.R;
import com.example.netflix_android.ViewModels.HomePageMovieByCatViewModel;
import com.example.netflix_android.adapters.CategoryAdapter;
import com.example.netflix_android.databinding.ActivityHomePageBinding;
import com.example.netflix_android.fragments.main_menu_fragment;

import java.util.ArrayList;
import java.util.List;
import java.util.logging.Logger;

public class HomePage extends AppCompatActivity {
    private RecyclerView categories_list;
    private CategoryAdapter main_adapter;

    // create binding variable
    private ActivityHomePageBinding binding;
    private HomePageMovieByCatViewModel viewModel;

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

        // Initialize the binding
        binding = ActivityHomePageBinding.inflate(getLayoutInflater());
        setContentView(binding.getRoot());

        // Set up the RecyclerView
        categories_list = binding.categoryRecyclerView;
        categories_list.setLayoutManager(new LinearLayoutManager(this, LinearLayoutManager.VERTICAL, false));
        categories_list.setHasFixedSize(true);
        main_adapter = new CategoryAdapter(this);
        categories_list.setAdapter(main_adapter);

//        // Create list of movies for the 'Drama' category
//        List<MovieDetailCat> dramaMovies = new ArrayList<>();
//        dramaMovies.add(new MovieDetailCat("1", "The Dictator", ""));
//        dramaMovies.add(new MovieDetailCat("2", "The Godfather", ""));
//        dramaMovies.add(new MovieDetailCat("3", "Schindler's List", ""));
//
//        // Create 'Drama' category with its list of movies
//        HomePageMovieByCat dramaCategory = new HomePageMovieByCat("Drama+++", dramaMovies);
//
//        // Create other categories with movies
//        List<HomePageMovieByCat> list = new ArrayList<>();
//        list.add(dramaCategory);
//
//        // You can replace these with more valid movies instead of null
//        List<MovieDetailCat> otherCategoryMovies = new ArrayList<>();
//        otherCategoryMovies.add(new MovieDetailCat("4", "Movie A", ""));
//        list.add(new HomePageMovieByCat("Category 1", otherCategoryMovies));
//
//        otherCategoryMovies.clear();
//        otherCategoryMovies.add(new MovieDetailCat("5", "Movie B", ""));
//        list.add(new HomePageMovieByCat("Category 2", otherCategoryMovies));
//
//        main_adapter.SetData(list);
//        categories_list.scrollToPosition(0);


        viewModel = new ViewModelProvider(this).get(HomePageMovieByCatViewModel.class);


        viewModel.getMoviesList().observe(this, movies -> {
            if (movies != null) {
                // When the data is received, update the adapter
                main_adapter.SetData(movies);
                categories_list.scrollToPosition(0);
            }
        });


        viewModel.fetchMoviesByCategory();
    }
}