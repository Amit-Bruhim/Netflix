package com.example.netflix_android.ViewModels;


import androidx.lifecycle.LifecycleOwner;

import androidx.lifecycle.MutableLiveData;
import androidx.lifecycle.ViewModel;

import com.example.netflix_android.API.MovieAPI;


import com.example.netflix_android.Entities.MovieDetailMovie;



public class MovieViewModel extends ViewModel {
    private MutableLiveData<MovieDetailMovie> movieMutableLiveData;
    private MovieAPI api;
    public MovieViewModel(){
        this.api=new MovieAPI();
        this.movieMutableLiveData= new MutableLiveData<>();

    }





















    public MutableLiveData<MovieDetailMovie> getMovie(){
        return movieMutableLiveData;
    }

    public void getMovieById(String id){
        api.getMovieById(id,this.movieMutableLiveData);
    }
    public void postRecommendations (String id, MutableLiveData<Integer> flag){
        api.postRecommendations(id,flag);
    }
}