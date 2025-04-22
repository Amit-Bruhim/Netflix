package com.example.netflix_android.Activities;

import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.util.Base64;
import android.widget.Button;
import android.widget.CheckBox;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.appcompat.app.AppCompatActivity;
import androidx.lifecycle.MutableLiveData;
import androidx.lifecycle.ViewModelProvider;

import com.example.netflix_android.Entities.Category;
import com.example.netflix_android.Entities.Movie;
import com.example.netflix_android.R;
import com.example.netflix_android.ViewModels.CategoryViewModel;
import com.example.netflix_android.ViewModels.MovieListViewModel;
import com.example.netflix_android.ViewModels.MovieViewModel;

import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;

public class AddMovieActivity extends AppCompatActivity {

    private EditText etName, etYear, etMinutes, etDescription, etActors;
    private Button btnChooseImage, btnChooseVideo, btnAddMovie;
    private TextView tvSelectedImage, tvSelectedVideo;
    private LinearLayout categoriesContainer;

    private MovieListViewModel movieViewModel;
    private CategoryViewModel categoryViewModel;

    private List<Category> categoryList = new ArrayList<>();
    private List<CheckBox> categoryCheckBoxes = new ArrayList<>();

    private String base64Image = "";
    private String base64Video = "";

    private final ActivityResultLauncher<Intent> imagePickerLauncher =
            registerForActivityResult(new ActivityResultContracts.StartActivityForResult(), result -> {
                if (result.getResultCode() == RESULT_OK && result.getData() != null) {
                    Uri imageUri = result.getData().getData();
                    base64Image = uriToBase64WithPrefix(imageUri, "image/jpeg"); // add prefix
                    tvSelectedImage.setText("Image selected");
                }
            });

    private final ActivityResultLauncher<Intent> videoPickerLauncher =
            registerForActivityResult(new ActivityResultContracts.StartActivityForResult(), result -> {
                if (result.getResultCode() == RESULT_OK && result.getData() != null) {
                    Uri videoUri = result.getData().getData();
                    base64Video = uriToBase64WithPrefix(videoUri, "video/mp4"); // add prefix
                    tvSelectedVideo.setText("Video selected");
                }
            });

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_add_movie);

        ImageView btnBack = findViewById(R.id.backButton);
        btnBack.setOnClickListener(v -> finish());

        etName = findViewById(R.id.etName);
        etYear = findViewById(R.id.etYear);
        etMinutes = findViewById(R.id.etMinutes);
        etDescription = findViewById(R.id.etDescription);
        etActors = findViewById(R.id.etActors);
        btnChooseImage = findViewById(R.id.btnChooseImage);
        btnChooseVideo = findViewById(R.id.btnChooseVideo);
        btnAddMovie = findViewById(R.id.btnAddMovie);
        tvSelectedImage = findViewById(R.id.tvSelectedImage);
        tvSelectedVideo = findViewById(R.id.tvSelectedVideo);
        categoriesContainer = findViewById(R.id.categoriesContainer);

        movieViewModel = new ViewModelProvider(this).get(MovieListViewModel.class);
        categoryViewModel = new ViewModelProvider(this).get(CategoryViewModel.class);

        categoryViewModel.getCategoryList().observe(this, categories -> {
            categoryList = categories;
            categoriesContainer.removeAllViews();
            categoryCheckBoxes.clear();
            for (Category cat : categories) {
                CheckBox cb = new CheckBox(this);
                cb.setText(cat.getName());
                cb.setTag(cat.get_id());
                categoriesContainer.addView(cb);
                categoryCheckBoxes.add(cb);
            }
        });
        categoryViewModel.fetchCategories();

        btnChooseImage.setOnClickListener(v -> {
            Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
            intent.setType("image/*");
            imagePickerLauncher.launch(intent);
        });

        btnChooseVideo.setOnClickListener(v -> {
            Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
            intent.setType("video/*");
            videoPickerLauncher.launch(intent);
        });

        btnAddMovie.setOnClickListener(v -> {
            String name = etName.getText().toString().trim();
            String yearStr = etYear.getText().toString().trim();
            String minutesStr = etMinutes.getText().toString().trim();

            if (name.isEmpty() || yearStr.isEmpty() || minutesStr.isEmpty()) {
                Toast.makeText(this, "Please fill in all required fields", Toast.LENGTH_SHORT).show();
                return;
            }

            int year = Integer.parseInt(yearStr);
            int minutes = Integer.parseInt(minutesStr);
            String description = etDescription.getText().toString().trim();
            String actorsRaw = etActors.getText().toString().trim();

            ArrayList<String> actors = new ArrayList<>();
            for (String actor : actorsRaw.split(",")) {
                if (!actor.trim().isEmpty()) actors.add(actor.trim());
            }

            ArrayList<String> selectedCategories = new ArrayList<>();
            for (CheckBox cb : categoryCheckBoxes) {
                if (cb.isChecked()) selectedCategories.add((String) cb.getTag());
            }

            Movie movie = new Movie(
                    "0", name, year, minutes,
                    selectedCategories, actors,
                    base64Image, base64Video, description
            );

            MutableLiveData<Integer> addFlag = new MutableLiveData<>();
            movieViewModel.addMovie(movie, addFlag);

            addFlag.observe(this, status -> {
                if (status == 1) {
                    Toast.makeText(this, "Movie added successfully", Toast.LENGTH_SHORT).show();
                    finish();
                } else {
                    Toast.makeText(this, "Failed to add movie", Toast.LENGTH_SHORT).show();
                }
            });
        });
    }

    private String uriToBase64WithPrefix(Uri uri, String typePrefix) {
        try {
            InputStream inputStream = getContentResolver().openInputStream(uri);
            byte[] bytes = new byte[inputStream.available()];
            inputStream.read(bytes);
            inputStream.close();
            String base64 = Base64.encodeToString(bytes, Base64.NO_WRAP);
            return "data:" + typePrefix + ";base64," + base64;
        } catch (Exception e) {
            e.printStackTrace();
            return "";
        }
    }
}