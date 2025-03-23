package com.example.netflix_android.Activities;

import android.os.Bundle;
import android.util.Log;
import android.widget.Button;
import android.content.Intent;

import androidx.appcompat.app.AppCompatActivity;
import androidx.fragment.app.FragmentTransaction;
import androidx.lifecycle.ViewModelProvider;

import com.example.netflix_android.Entities.Category;
import com.example.netflix_android.R;
import com.example.netflix_android.ViewModels.CategoryViewModel;
import com.example.netflix_android.databinding.ActivityChooseCategoryBinding;
import com.example.netflix_android.fragments.main_menu_fragment;

public class ChooseCategory extends AppCompatActivity {
    private ActivityChooseCategoryBinding binding;
    private CategoryViewModel categoryViewModel;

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
        binding = ActivityChooseCategoryBinding.inflate(getLayoutInflater());
        setContentView(binding.getRoot());

        // Initialize the ViewModel using ViewModelProvider
        categoryViewModel = new ViewModelProvider(this).get(CategoryViewModel.class);

        // Observe the categories list (LiveData) for changes
        categoryViewModel.getCategoriesList().observe(this, categories -> {
            // Make sure categories is not null
            if (categories != null) {
                // Loop through the categories and dynamically add buttons
                for (Category category : categories) {
                    Log.d("ChooseCategory", "Category: " + category.getName());
                    Button button = new Button(ChooseCategory.this);
                    button.setText(category.getName()); // Set the name of the category

                    // Set up a click listener for each button
                    button.setOnClickListener(view -> {
                        // Create an intent to navigate to a new activity
                        Intent intent = new Intent(ChooseCategory.this, SearchPage.class);
                        intent.putExtra("query", category.getName()); // Pass category name
                        startActivity(intent);
                    });

                    // Add the button to the layout
                    binding.categoryLayout.addView(button);
                }
            }
        });

        // Fetch categories from the API
        categoryViewModel.fetchCategories();
    }
}
