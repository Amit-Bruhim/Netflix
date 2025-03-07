package com.example.netflix_android.Activities;

import android.os.Bundle;
import android.util.Log;

import androidx.appcompat.app.AppCompatActivity;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import com.example.netflix_android.Entities.HomePageMovieByCat;
import com.example.netflix_android.Entities.MovieDetailCat;
import com.example.netflix_android.adapters.CategoryAdapter;
import com.example.netflix_android.databinding.ActivityHomePageBinding;

import java.util.ArrayList;
import java.util.List;
import java.util.logging.Logger;

public class HomePage extends AppCompatActivity {
    private RecyclerView categories_list;
    private CategoryAdapter main_adapter;

    // create binding variable
    private ActivityHomePageBinding binding;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Initialize the binding
        binding = ActivityHomePageBinding.inflate(getLayoutInflater());
        // load the views in the layout, binding.getRoot() returns the activity layout
        setContentView(binding.getRoot());
        categories_list = binding.categoryRecyclerView;
        categories_list.setLayoutManager(new LinearLayoutManager(this));
        main_adapter = new CategoryAdapter(this);
        categories_list.setAdapter(main_adapter);


//        List<MovieDetailCat> dramaMovies = new ArrayList<>();
//        dramaMovies.add(new MovieDetailCat("1", "The Dictator",""));
//        dramaMovies.add(new MovieDetailCat("2", "The Godfather",""));
//        dramaMovies.add(new MovieDetailCat("3", "Schindler's List",""));
//        HomePageMovieByCat dramaCategory = new HomePageMovieByCat("Drama", dramaMovies);
//        List<HomePageMovieByCat> list = new ArrayList<>();
//        list.add(dramaCategory);
//        list.add(new HomePageMovieByCat("drama1", dramaMovies));
//        list.add(new HomePageMovieByCat("drama2", null));
//        list.add(new HomePageMovieByCat("drama3", null));

        // Create list of movies for the 'Drama' category
        List<MovieDetailCat> dramaMovies = new ArrayList<>();
        dramaMovies.add(new MovieDetailCat("1", "The Dictator", ""));
        dramaMovies.add(new MovieDetailCat("2", "The Godfather", ""));
        dramaMovies.add(new MovieDetailCat("3", "Schindler's List", ""));

        // Create 'Drama' category with its list of movies
        HomePageMovieByCat dramaCategory = new HomePageMovieByCat("Drama+++", dramaMovies);

        // Create other categories with movies
        List<HomePageMovieByCat> list = new ArrayList<>();
        list.add(dramaCategory);

        // You can replace these with more valid movies instead of null
        List<MovieDetailCat> otherCategoryMovies = new ArrayList<>();
        otherCategoryMovies.add(new MovieDetailCat("4", "Movie A", ""));
        list.add(new HomePageMovieByCat("Category 1", otherCategoryMovies));

        otherCategoryMovies.clear();
        otherCategoryMovies.add(new MovieDetailCat("5", "Movie B", ""));
        list.add(new HomePageMovieByCat("Category 2", otherCategoryMovies));



        main_adapter.SetData(list);
        categories_list.scrollToPosition(0);
        Log.e("SSSSSSSSSSSSSSS", "ddddddddddddd");

    }
}