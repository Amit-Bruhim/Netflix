package com.example.netflix_android.ViewModels;

import androidx.lifecycle.MutableLiveData;
import androidx.lifecycle.ViewModel;

import com.example.netflix_android.API.MovieAPI;
import com.example.netflix_android.Entities.MovieDetailCat;

import java.util.List;

public class MovieByCatListViewModel extends ViewModel {
    private MutableLiveData<List<MovieDetailCat>> moviesListLiveData;
    private MovieAPI movieAPI;

    public MovieByCatListViewModel() {
        movieAPI = new MovieAPI();
        moviesListLiveData = new MutableLiveData<>();
    }

    public MutableLiveData<List<MovieDetailCat>> getMoviesListLiveData() {
        return moviesListLiveData;
    }

    public void fetchMoviesByQuery(String query) {
        movieAPI.fetchMoviesByQuery(query, moviesListLiveData);
    }
    public void getRecs(String id){
        movieAPI.getRecommendations(id,this.moviesListLiveData);
    }

}
