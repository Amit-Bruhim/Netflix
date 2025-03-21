package com.example.netflix_android.ViewModels;

import androidx.lifecycle.MutableLiveData;

import com.example.netflix_android.API.CategoryAPI;
import com.example.netflix_android.Entities.Category;

import java.util.List;

public class CategoryViewModel {
    private MutableLiveData<List<Category>> categoriesListLiveData;
    private CategoryAPI categoryAPI;
    public CategoryViewModel() {
        categoryAPI = new CategoryAPI();
        categoriesListLiveData = new MutableLiveData<>();
    }
    public MutableLiveData<List<Category>> getCategoriesList() {
        if (categoriesListLiveData == null) {
            categoriesListLiveData = new MutableLiveData<>();
        }
        return categoriesListLiveData;
        }
    public void fetchCategories() {
        categoryAPI.fetchCategories(categoriesListLiveData);
    }
}
