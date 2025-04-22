package com.example.netflix_android.Activities;

import android.os.Bundle;
import android.widget.ArrayAdapter;
import android.widget.Button;
import android.widget.ImageView;
import android.widget.Spinner;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;
import androidx.lifecycle.MutableLiveData;
import androidx.lifecycle.ViewModelProvider;

import com.example.netflix_android.Entities.Movie;
import com.example.netflix_android.R;
import com.example.netflix_android.ViewModels.MovieListViewModel;
import com.example.netflix_android.ViewModels.MovieViewModel;

import java.util.List;

public class DeleteMovieActivity extends AppCompatActivity {

    private Spinner spinnerMovies;
    private Button btnConfirmDelete;
    private MovieListViewModel viewModel;
    private ArrayAdapter<Movie> adapter; // changed to Movie

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_delete_movie);

        ImageView btnBack = findViewById(R.id.backButton);
        btnBack.setOnClickListener(v -> finish());

        spinnerMovies = findViewById(R.id.spinnerMovies);
        btnConfirmDelete = findViewById(R.id.btnConfirmDelete);
        viewModel = new ViewModelProvider(this).get(MovieListViewModel.class);

        // Observe the movies list and populate the Spinner
        viewModel.getMoviesListLiveData().observe(this, movies -> {
            adapter = new ArrayAdapter<>(this, android.R.layout.simple_spinner_item, movies);
            adapter.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item);
            spinnerMovies.setAdapter(adapter);
        });

        // Fetch the list of all movies from the server
        viewModel.fetchAllMovies();

        // Handle delete button click
        btnConfirmDelete.setOnClickListener(v -> {
            Movie selectedMovie = (Movie) spinnerMovies.getSelectedItem(); // changed to Movie
            if (selectedMovie == null) {
                Toast.makeText(this, "No movie selected", Toast.LENGTH_SHORT).show();
                return;
            }

            MutableLiveData<Integer> deleteFlag = new MutableLiveData<>();
            viewModel.deleteMovie(selectedMovie, deleteFlag);

            deleteFlag.observe(this, status -> {
                if (status == 1) {
                    Toast.makeText(this, "Movie deleted successfully", Toast.LENGTH_SHORT).show();
                    viewModel.fetchAllMovies(); // refresh list
                } else if (status == -1) {
                    Toast.makeText(this, "Failed to delete movie", Toast.LENGTH_SHORT).show();
                }
            });
        });
    }
}