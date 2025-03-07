package com.example.netflix_android.Activities;

import android.os.Bundle;
import android.util.Log;

import androidx.appcompat.app.AppCompatActivity;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import com.example.netflix_android.Entities.HomePageMovieByCat;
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
        List<HomePageMovieByCat> list = new ArrayList<>();
        list.add(new HomePageMovieByCat("drama1", null));
        list.add(new HomePageMovieByCat("drama2", null));
        list.add(new HomePageMovieByCat("drama3", null));
        list.add(new HomePageMovieByCat("drama4", null));
        list.add(new HomePageMovieByCat("drama5", null));
        main_adapter.SetData(list);
        categories_list.scrollToPosition(0);
        Log.e("SSSSSSSSSSSSSSS", "ddddddddddddd");

    }
}