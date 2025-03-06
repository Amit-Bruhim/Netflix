package com.example.netflix_android.Entities;

import java.util.ArrayList;

public class HomePageMovieByCat {

    private String cat_name;
    private ArrayList<Movie> movies;

    public HomePageMovieByCat(String cat_name, ArrayList<Movie> movies) {
        this.cat_name = cat_name;
        this.movies = movies;
    }

    public String getCat_name() {
        return cat_name;
    }

    public void setCat_name(String cat_name) {
        this.cat_name = cat_name;
    }

    public ArrayList<Movie> getMovies() {
        return movies;
    }

    public void setMovies(ArrayList<Movie> movies) {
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
