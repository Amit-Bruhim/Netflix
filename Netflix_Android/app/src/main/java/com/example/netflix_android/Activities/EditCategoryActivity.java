package com.example.netflix_android.Activities;

import android.os.Bundle;
import android.view.View;
import android.widget.Button;
import android.widget.CheckBox;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;
import androidx.lifecycle.MutableLiveData;

import com.example.netflix_android.Entities.Category;
import com.example.netflix_android.R;
import com.example.netflix_android.ViewModels.CategoryViewModel;

public class EditCategoryActivity extends AppCompatActivity {

    private EditText etCategoryName;
    private CheckBox cbPromoted;
    private Button btnSave;

    private CategoryViewModel viewModel;
    private boolean isNew;
    private String id;

    @Override

    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        setContentView(R.layout.activity_edit_category);

        ImageView btnBack = findViewById(R.id.backButton);
        btnBack.setOnClickListener(v -> finish());

        etCategoryName = findViewById(R.id.etCategoryName);
        cbPromoted = findViewById(R.id.cbPromoted);
        btnSave = findViewById(R.id.btnSave);
        Button btnDelete = findViewById(R.id.btnDelete);
        viewModel = new CategoryViewModel();

        isNew = getIntent().getBooleanExtra("isNew", false);
        id = getIntent().getStringExtra("categoryId");
        String name = getIntent().getStringExtra("categoryName");
        boolean promoted = getIntent().getBooleanExtra("categoryPromoted", false);

        if (!isNew) {
            etCategoryName.setText(name);
            cbPromoted.setChecked(promoted);
            btnDelete.setVisibility(View.VISIBLE);
            btnDelete.setOnClickListener(v -> {
                new androidx.appcompat.app.AlertDialog.Builder(this)
                        .setTitle("Delete Category")
                        .setMessage("Are you sure you want to delete this category?")
                        .setPositiveButton("Yes", (dialog, which) -> {
                            Category toDelete = new Category(id, null, false);
                            viewModel.deleteCategory(toDelete, new MutableLiveData<>());
                            Toast.makeText(this, "Category deleted", Toast.LENGTH_SHORT).show();
                            finish();
                        })
                        .setNegativeButton("Cancel", null)
                        .show();
            });
        }

        MutableLiveData<Integer> flag = new MutableLiveData<>(0);

        btnSave.setOnClickListener(v -> {
            String updatedName = etCategoryName.getText().toString().trim();
            boolean updatedPromoted = cbPromoted.isChecked();

            if (updatedName.isEmpty()) {
                Toast.makeText(this, "Category name cannot be empty", Toast.LENGTH_SHORT).show();
                return;
            }

            Category body = new Category(id, updatedName, updatedPromoted);

            if (isNew) {
                viewModel.addCategory(body, flag);
                Toast.makeText(this, "Category added: " + updatedName, Toast.LENGTH_SHORT).show();
            } else {
                viewModel.updateCategory(body, flag);
                Toast.makeText(this, "Updated: " + updatedName + ", promoted: " + updatedPromoted, Toast.LENGTH_SHORT).show();
            }

            finish();
        });
    }

}