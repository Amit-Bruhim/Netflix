package com.example.netflix_android.ViewModels;

import androidx.lifecycle.MutableLiveData;
import androidx.lifecycle.ViewModel;

import com.example.netflix_android.API.MovieAPI;
import com.example.netflix_android.Entities.HomePageMovieByCat;

import java.util.List;

public class HomePageMovieByCatViewModel extends ViewModel {

    private MutableLiveData<List<HomePageMovieByCat>> moviesListLiveData;
    private MovieAPI movieAPI;

    public HomePageMovieByCatViewModel() {
        movieAPI = new MovieAPI();
        moviesListLiveData = new MutableLiveData<>();
    }

    public MutableLiveData<List<HomePageMovieByCat>> getMoviesList() {
        if (moviesListLiveData == null) {
            moviesListLiveData = new MutableLiveData<>();
        }
        return moviesListLiveData;
    }

    public void fetchMoviesByCategory() {
        movieAPI.fetchMoviesByCategory(moviesListLiveData);
    }
}
