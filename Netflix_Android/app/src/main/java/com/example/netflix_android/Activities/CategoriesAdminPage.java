package com.example.netflix_android.Activities;

import android.content.Intent;
import android.os.Bundle;
import android.widget.Button;
import android.widget.ImageView;

import androidx.appcompat.app.AppCompatActivity;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import com.example.netflix_android.Entities.Category;
import com.example.netflix_android.R;
import com.example.netflix_android.ViewModels.CategoryViewModel;
import com.example.netflix_android.adapters.AdminCategoryAdapter;
import com.example.netflix_android.databinding.ActivityCategoriesAdminPageBinding;

import java.util.ArrayList;
import java.util.List;

public class CategoriesAdminPage extends AppCompatActivity {

    // create binding variable
    private ActivityCategoriesAdminPageBinding binding;
    private RecyclerView list;
    private Button button;
    private CategoryViewModel categoryViewModel;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Initialize the binding
        binding = ActivityCategoriesAdminPageBinding.inflate(getLayoutInflater());
        // load the views in the layout, binding.getRoot() returns the activity layout
        setContentView(binding.getRoot());

        ImageView btnBack = findViewById(R.id.backButton);
        btnBack.setOnClickListener(v -> finish());

        list = binding.recyclerView;
        button = binding.btnAction;
        list.setLayoutManager(new LinearLayoutManager(this, LinearLayoutManager.VERTICAL, false));

        AdminCategoryAdapter adapter = new AdminCategoryAdapter(this);
        list.setAdapter(adapter);
        categoryViewModel = new CategoryViewModel();
        categoryViewModel.getCategoriesList().observe(this, adapter::setCategories);
        categoryViewModel.fetchCategories();


        button.setOnClickListener(v -> {
            Intent intent = new Intent(this, EditCategoryActivity.class);
            intent.putExtra("isNew", true);
            startActivity(intent);
        });



    }
    @Override
    protected void onResume() {
        super.onResume();
        categoryViewModel.fetchCategories();
    }
}