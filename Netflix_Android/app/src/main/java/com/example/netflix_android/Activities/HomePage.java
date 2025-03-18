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
import com.example.netflix_android.GlobalVars;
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


        viewModel = new HomePageMovieByCatViewModel();


        viewModel.getMoviesList().observe(this, movies -> {
            if (movies != null) {
                // When the data is received, update the adapter
                main_adapter.SetData(movies);
                categories_list.scrollToPosition(0);
            }
        });


        viewModel.fetchMoviesByCategory();
        Log.d("GlobalVars", "User: " +(GlobalVars.getCurrentUser()));
    }
}