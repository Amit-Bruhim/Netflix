package com.example.netflix_android.ViewModels;


import androidx.lifecycle.LifecycleOwner;

import androidx.lifecycle.MutableLiveData;
import androidx.lifecycle.ViewModel;

import com.example.netflix_android.API.MovieAPI;

import com.example.netflix_android.Entities.Movie;
import com.example.netflix_android.Entities.MovieDetailMovie;

import java.util.List;

public class MovieListViewModel extends ViewModel {

    private MutableLiveData<List<Movie>> moviesListLiveData = new MutableLiveData<>();
    private MovieAPI movieAPI;

    public MovieListViewModel() {
        movieAPI = new MovieAPI();
    }

    public MutableLiveData<List<Movie>> getMoviesListLiveData() {
        return moviesListLiveData;
    }

    public void fetchAllMovies() {
        movieAPI.fetchAllMovies(moviesListLiveData);
    }

    public void deleteMovie(Movie movie, MutableLiveData<Integer> flag) {
        movieAPI.deleteMovie(movie.get_id(), flag);
    }

    public void addMovie(Movie movie, MutableLiveData<Integer> flag) {
        movieAPI.addMovie(movie, flag);
    }

    public void updateMovie(Movie movie, MutableLiveData<Integer> flag) {
        movieAPI.updateMovie(movie, flag);
    }


}