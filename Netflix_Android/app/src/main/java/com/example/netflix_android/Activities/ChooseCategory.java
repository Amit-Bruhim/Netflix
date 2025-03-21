package com.example.netflix_android.Activities;

import android.os.Bundle;
import androidx.appcompat.app.AppCompatActivity;
import androidx.lifecycle.Observer;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import com.example.netflix_android.ViewModels.CategoryViewModel;
import com.example.netflix_android.adapters.CategoryNameAdapter;
import com.example.netflix_android.databinding.ActivityChooseCategoryBinding;
import com.example.netflix_android.Entities.Category;

import java.util.ArrayList;
import java.util.List;

public class ChooseCategory extends AppCompatActivity {

    // Create binding variable
    private ActivityChooseCategoryBinding binding;
    private CategoryViewModel categoryViewModel;
    private CategoryNameAdapter categoryNameAdapter;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Initialize the binding
        binding = ActivityChooseCategoryBinding.inflate(getLayoutInflater());
        // Set the content view using the root of the binding layout
        setContentView(binding.getRoot());

        // Initialize the RecyclerView
        binding.categoriesRecyclerView.setLayoutManager(new LinearLayoutManager(this));

        // Initialize the CategoryNameAdapter with an empty list
        categoryNameAdapter = new CategoryNameAdapter(this, new ArrayList<>());
        binding.categoriesRecyclerView.setAdapter(categoryNameAdapter);

        // Initialize the CategoryViewModel
        categoryViewModel = new CategoryViewModel();

        // Observe the LiveData for categories
        categoryViewModel.getCategoriesList().observe(this, new Observer<List<Category>>() {
            @Override
            public void onChanged(List<Category> categories) {
                categoryNameAdapter.SetData(categories); // Update the adapter with new categories
            }
        });

        // Fetch categories when the activity is created
        categoryViewModel.fetchCategories();
    }
}
