package com.example.netflix_android.ViewModels;

import androidx.lifecycle.LiveData;
import androidx.lifecycle.MutableLiveData;
import androidx.lifecycle.ViewModel;

import com.example.netflix_android.API.CategoryAPI;
import com.example.netflix_android.Entities.Category;

import java.util.List;

public class CategoryViewModel extends ViewModel {
    private MutableLiveData<List<Category>> categoriesListLiveData;
    private CategoryAPI categoryAPI;

    public CategoryViewModel() {
        categoryAPI = new CategoryAPI();
        categoriesListLiveData = new MutableLiveData<>();
    }

    // Return the observable LiveData
    public MutableLiveData<List<Category>> getCategoryList() {
        return categoriesListLiveData;
    }

    // Fetch categories from the API
    public void fetchCategories() {
        categoryAPI.fetchCategories(categoriesListLiveData);
    }

    public void updateCategory(Category cat, MutableLiveData<Integer> flag){
        categoryAPI.updateCategory(cat, flag);
    }

    public MutableLiveData<List<Category>> getCategoriesList() {
        if (categoriesListLiveData == null) {
            categoriesListLiveData = new MutableLiveData<>();
        }
        return categoriesListLiveData;
        }

    public void addCategory(Category cat, MutableLiveData<Integer> flag) {
        categoryAPI.addCategory(cat, flag);
    }

    public void deleteCategory(Category category, MutableLiveData<Integer> flag) {
        categoryAPI.deleteCategory(category, flag);
    }

    

}