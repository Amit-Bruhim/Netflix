package com.example.netflix_android.Activities;

import android.content.Intent;
import android.os.Bundle;
import android.util.Log;

import androidx.appcompat.app.AppCompatActivity;
import androidx.fragment.app.FragmentTransaction;
import androidx.lifecycle.MutableLiveData;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import com.example.netflix_android.R;
import com.example.netflix_android.ImageLoaderTask;
import com.example.netflix_android.ViewModels.MovieViewModel;
import com.example.netflix_android.ViewModels.MoviesListViewModel;
import com.example.netflix_android.adapters.MovieAdapter;
import com.example.netflix_android.databinding.ActivityMovieDetailsBinding;
import com.example.netflix_android.fragments.main_menu_fragment;

import java.util.ArrayList;

public class MovieDetails extends AppCompatActivity {

    // create binding variable
    private ActivityMovieDetailsBinding binding;
    private MovieViewModel movieViewModel;
    private MoviesListViewModel movieListViewModel;
    private String link;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Initialize the binding
        binding = ActivityMovieDetailsBinding.inflate(getLayoutInflater());
        // load the views in the layout, binding.getRoot() returns the activity layout
        setContentView(binding.getRoot());

        // Add the fragment dynamically to the container (header_container)
        if (savedInstanceState == null) {
            main_menu_fragment headerFragment = new main_menu_fragment();
            FragmentTransaction transaction = getSupportFragmentManager().beginTransaction();
            transaction.replace(R.id.header_container, headerFragment); // Replace the container with the fragment
            transaction.commit();
        }
        movieListViewModel = new MoviesListViewModel();
        movieViewModel = new MovieViewModel();
        movieViewModel.getMovie().observe(this,movie->{
            binding.title.setText(movie.getName());
            new ImageLoaderTask(binding.moviePoster).execute(movie.getDisplayFromServer());

            binding.movieYear.setText("Year: "+movie.getYear());
            binding.movieMinutes.setText("Minutes: "+movie.getMinutes());
            binding.movieDescription.setText("Description:"+movie.getDescription());
            binding.movieActors.setText("Actors: "+String.join(", ",movie.getActors()));
            binding.movieGenre.setText("Genres: " +String.join(", ",movie.getStringCategories()));
            link = movie.getVideoFromServer();
        });
        Intent intent = getIntent();
        String movieId = intent.getStringExtra("movieId");
        movieViewModel.getMovieById(movieId);

        MovieAdapter movieAdapter = new MovieAdapter(this, new ArrayList<>());
        binding.recyclerView.setAdapter(movieAdapter);
        binding.recyclerView.setLayoutManager(new LinearLayoutManager(this, LinearLayoutManager.VERTICAL, false));
        movieListViewModel.getMoviesListLiveData().observe(this, movieAdapter::setData);
        movieListViewModel.getRecs(movieId);
        MutableLiveData<Integer> flag = new MutableLiveData<>(0);
        flag.observe(this,value->{
            if(value==1){
                Intent watchIntent = new Intent(this,WatchVideo.class);
                watchIntent.putExtra("link",link);
                startActivity(watchIntent);
            }
            else if(value==-1){
                flag.setValue(0);
            }
        });
        binding.watchButton.setOnClickListener(l->{
            movieViewModel.postRecommendations(movieId,flag);
        });
    }
}