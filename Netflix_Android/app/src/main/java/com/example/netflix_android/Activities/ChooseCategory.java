package com.example.netflix_android.Activities;

import android.os.Bundle;
import android.util.Log;
import android.widget.Button;
import android.widget.LinearLayout;
import android.content.Intent;

import androidx.appcompat.app.AppCompatActivity;
import androidx.lifecycle.ViewModelProvider;

import com.example.netflix_android.Entities.Category;
import com.example.netflix_android.ViewModels.CategoryViewModel;
import com.example.netflix_android.databinding.ActivityChooseCategoryBinding;

public class ChooseCategory extends AppCompatActivity {
    private ActivityChooseCategoryBinding binding;
    private CategoryViewModel categoryViewModel;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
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
                        Intent intent = new Intent(ChooseCategory.this, CategoryDetail.class);
                        intent.putExtra("CATEGORY_ID", category.get_id()); // Pass category name
                        Log.d("CategoryClick", "Selected category ID: " + category.get_id());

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
