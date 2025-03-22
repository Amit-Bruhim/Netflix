package com.example.netflix_android.ViewModels;

import androidx.lifecycle.MutableLiveData;
import androidx.lifecycle.ViewModel;

import com.example.netflix_android.API.CategoryAPI;
import com.example.netflix_android.API.MovieAPI;
import com.example.netflix_android.Entities.HomePageMovieByCat;

public class CategoryDetailViewModel extends ViewModel {
    private MutableLiveData<HomePageMovieByCat> categoryLiveData;
    private CategoryAPI categoryAPI;

    public CategoryDetailViewModel() {
        categoryAPI = new CategoryAPI();
        categoryLiveData = new MutableLiveData<>();
    }

    public MutableLiveData<HomePageMovieByCat> getCategoryLiveData() {
        return categoryLiveData;
    }

    public void fetchMoviesByCategory(String categoryId) {
        categoryAPI.fetchMoviesByCategory(categoryId, categoryLiveData);
    }
}
