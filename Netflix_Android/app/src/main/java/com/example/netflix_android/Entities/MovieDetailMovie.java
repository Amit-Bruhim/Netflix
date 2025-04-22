package com.example.netflix_android.Entities;

import com.example.netflix_android.R;
import com.example.netflix_android.WebService.ApiHelper;

import java.util.ArrayList;

public class MovieDetailMovie {

    private String _id;

    private String name;
    private int year = 0;
    private int minutes = 0;

    private ArrayList<MovieDetailCat> categories;
    private ArrayList<String> actors;
    private String display = "photos/h.jpg";
    private String video = "";
    private String description = "";

    public MovieDetailMovie(String _id, String name, int year, int minutes, ArrayList<MovieDetailCat> categories, ArrayList<String> actors, String display, String video, String description) {
        this._id = _id;
        this.name = name;
        this.year = year;
        this.minutes = minutes;
        this.categories = categories;
        this.actors = actors;
        this.display = display;
        this.video = video;
        this.description = description;
    }

    public String get_id() {
        return _id;
    }

    public void set_id(String _id) {
        this._id = _id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getYear() {
        return year;
    }

    public void setYear(int year) {
        this.year = year;
    }

    public int getMinutes() {
        return minutes;
    }

    public void setMinutes(int minutes) {
        this.minutes = minutes;
    }

    public ArrayList<MovieDetailCat> getCategories() {
        return categories;
    }

    public void setCategories(ArrayList<MovieDetailCat> categories) {
        this.categories = categories;
    }

    public ArrayList<String> getActors() {
        return actors;
    }

    public void setActors(ArrayList<String> actors) {
        this.actors = actors;
    }

    public String getDisplay() {
        return display;
    }

    public void setDisplay(String display) {
        this.display = display;
    }
    public String getDisplayFromServer() {
        return ApiHelper.context.getString(R.string.baseUrlDisplay) + display;

    }
    public String getVideoFromServer() {
        return ApiHelper.context.getString(R.string.baseUrlVideos) + video;

    }

    public String getVideo() {
        return video;
    }

    public void setVideo(String video) {
        this.video = video;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
    public ArrayList<String> getStringCategories(){
        ArrayList<String> list = new ArrayList<>();
        for(MovieDetailCat cat: this.categories){
            list.add(cat.getName());
        }
        return list;
    }

    @Override
    public String toString() {
        return "MovieDetailMovie{" +
                "_id='" + _id + '\'' +
                ", name='" + name + '\'' +
                ", year=" + year +
                ", minutes=" + minutes +
                ", categories=" + categories +
                ", actors=" + actors +
                ", display='" + display + '\'' +
                ", video='" + video + '\'' +
                ", description='" + description + '\'' +
                '}';
    }
}
