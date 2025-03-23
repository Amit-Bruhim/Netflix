package com.example.netflix_android.Entities;

import java.util.ArrayList;
import java.util.List;

public class HomePageMovieByCat {

    private String cat_name;
    private List<MovieDetailCat> movies;

    public HomePageMovieByCat(String cat_name, List<MovieDetailCat> movies) {
        this.cat_name = cat_name;
        this.movies = movies;
    }

    public String getCat_name() {
        return cat_name;
    }

    public void setCat_name(String cat_name) {
        this.cat_name = cat_name;
    }

    public List<MovieDetailCat> getMovies() {
        return movies;
    }

    public void setMovies(ArrayList<MovieDetailCat> movies) {
        this.movies = movies;
    }

    @Override
    public String toString() {
        return "HomePageMovieByCat{" +
                "cat_name='" + cat_name + '\'' +
                ", movies=" + movies +
                '}';
    }
}
