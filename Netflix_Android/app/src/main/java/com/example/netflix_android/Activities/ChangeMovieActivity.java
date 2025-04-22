package com.example.netflix_android.Activities;

import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.util.Base64;
import android.widget.ArrayAdapter;
import android.widget.Button;
import android.widget.CheckBox;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.Spinner;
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

public class ChangeMovieActivity extends AppCompatActivity {

    private EditText etName, etYear, etMinutes, etDescription, etActors;
    private Button btnChooseImage, btnChooseVideo, btnUpdateMovie;
    private TextView tvSelectedImage, tvSelectedVideo;
    private LinearLayout categoriesContainer;
    private Spinner spinnerMovies;

    private MovieListViewModel movieViewModel;
    private CategoryViewModel categoryViewModel;

    private List<CheckBox> categoryCheckBoxes = new ArrayList<>();
    private List<Category> categoryList = new ArrayList<>();
    private List<Movie> allMovies = new ArrayList<>();
    private Movie selectedMovie;

    private String base64Image = "";
    private String base64Video = "";

    private final ActivityResultLauncher<Intent> imagePickerLauncher =
            registerForActivityResult(new ActivityResultContracts.StartActivityForResult(), result -> {
                if (result.getResultCode() == RESULT_OK && result.getData() != null) {
                    Uri imageUri = result.getData().getData();
                    base64Image = uriToBase64(imageUri);
                    tvSelectedImage.setText("Image selected");
                }
            });

    private final ActivityResultLauncher<Intent> videoPickerLauncher =
            registerForActivityResult(new ActivityResultContracts.StartActivityForResult(), result -> {
                if (result.getResultCode() == RESULT_OK && result.getData() != null) {
                    Uri videoUri = result.getData().getData();
                    base64Video = uriToBase64(videoUri);
                    tvSelectedVideo.setText("Video selected");
                }
            });

    @Override
    protected void onCreate(Bundle savedInstanceState) {


        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_change_movie);

        ImageView btnBack = findViewById(R.id.backButton);
        btnBack.setOnClickListener(v -> finish());

        spinnerMovies = findViewById(R.id.spinnerMovies);
        etName = findViewById(R.id.etName);
        etYear = findViewById(R.id.etYear);
        etMinutes = findViewById(R.id.etMinutes);
        etDescription = findViewById(R.id.etDescription);
        etActors = findViewById(R.id.etActors);
        btnChooseImage = findViewById(R.id.btnChooseImage);
        btnChooseVideo = findViewById(R.id.btnChooseVideo);
        tvSelectedImage = findViewById(R.id.tvSelectedImage);
        tvSelectedVideo = findViewById(R.id.tvSelectedVideo);
        btnUpdateMovie = findViewById(R.id.btnUpdateMovie);
        categoriesContainer = findViewById(R.id.categoriesContainer);

        movieViewModel = new ViewModelProvider(this).get(MovieListViewModel.class);
        categoryViewModel = new ViewModelProvider(this).get(CategoryViewModel.class);

        // Load movies
        movieViewModel.getMoviesListLiveData().observe(this, movies -> {
            allMovies = movies;
            ArrayAdapter<String> adapter = new ArrayAdapter<>(this, android.R.layout.simple_spinner_item);
            adapter.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item);
            for (Movie m : movies) {
                adapter.add(m.getName());
            }
            spinnerMovies.setAdapter(adapter);

            spinnerMovies.setOnItemSelectedListener(new android.widget.AdapterView.OnItemSelectedListener() {
                @Override
                public void onItemSelected(android.widget.AdapterView<?> parent, android.view.View view, int position, long id) {
                    selectedMovie = allMovies.get(position);
                    populateMovieDetails();
                }

                @Override
                public void onNothingSelected(android.widget.AdapterView<?> parent) {
                }
            });
        });
        movieViewModel.fetchAllMovies();

        // Load categories
        categoryViewModel.getCategoryList().observe(this, categories -> {
            categoryList = categories;
            refreshCategoryCheckboxes();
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

        btnUpdateMovie.setOnClickListener(v -> {
            if (selectedMovie == null) return;

            selectedMovie.setName(etName.getText().toString().trim());
            selectedMovie.setYear(Integer.parseInt(etYear.getText().toString()));
            selectedMovie.setMinutes(Integer.parseInt(etMinutes.getText().toString()));
            selectedMovie.setDescription(etDescription.getText().toString().trim());

            String[] actorArray = etActors.getText().toString().trim().split(",");
            ArrayList<String> actors = new ArrayList<>();
            for (String actor : actorArray) {
                if (!actor.trim().isEmpty()) actors.add(actor.trim());
            }
            selectedMovie.setActors(actors);

            ArrayList<String> selectedCatIds = new ArrayList<>();
            for (CheckBox cb : categoryCheckBoxes) {
                if (cb.isChecked()) selectedCatIds.add((String) cb.getTag());
            }
            selectedMovie.setCategories(selectedCatIds);

            if (!base64Image.isEmpty()) selectedMovie.setDisplay(base64Image);
            if (!base64Video.isEmpty()) selectedMovie.setVideo(base64Video);

            MutableLiveData<Integer> updateFlag = new MutableLiveData<>();
            movieViewModel.updateMovie(selectedMovie, updateFlag);

            updateFlag.observe(this, status -> {
                if (status == 1) {
                    Toast.makeText(this, "Movie updated successfully", Toast.LENGTH_SHORT).show();
                    movieViewModel.fetchAllMovies();
                } else {
                    Toast.makeText(this, "Failed to update movie", Toast.LENGTH_SHORT).show();
                }
            });
        });
    }

    private void populateMovieDetails() {
        etName.setText(selectedMovie.getName());
        etYear.setText(String.valueOf(selectedMovie.getYear()));
        etMinutes.setText(String.valueOf(selectedMovie.getMinutes()));
        etDescription.setText(selectedMovie.getDescription());
        etActors.setText(String.join(",", selectedMovie.getActors()));
        base64Image = selectedMovie.getDisplay();
        base64Video = selectedMovie.getVideo();
        tvSelectedImage.setText(base64Image != null && !base64Image.isEmpty() ? "Image loaded" : "No image selected");
        tvSelectedVideo.setText(base64Video != null && !base64Video.isEmpty() ? "Video loaded" : "No video selected");

        refreshCategoryCheckboxes();
    }

    private void refreshCategoryCheckboxes() {
        if (categoryList == null || selectedMovie == null) return;
        categoriesContainer.removeAllViews();
        categoryCheckBoxes.clear();

        for (Category cat : categoryList) {
            CheckBox cb = new CheckBox(this);
            cb.setText(cat.getName());
            cb.setTag(cat.get_id());
            cb.setChecked(selectedMovie.getCategories().contains(cat.get_id()));
            categoriesContainer.addView(cb);
            categoryCheckBoxes.add(cb);
        }
    }

    private String uriToBase64(Uri uri) {
        try {
            InputStream inputStream = getContentResolver().openInputStream(uri);
            byte[] bytes = new byte[inputStream.available()];
            inputStream.read(bytes);
            inputStream.close();
            return "data:" + getContentResolver().getType(uri) + ";base64," + Base64.encodeToString(bytes, Base64.NO_WRAP);
        } catch (Exception e) {
            e.printStackTrace();
            return "";
        }
    }
}