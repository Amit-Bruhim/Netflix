package com.example.netflix_android.Entities;

import com.example.netflix_android.R;
import com.example.netflix_android.WebService.ApiHelper;

public class MovieDetailCat {

    private String _id;
    private String name;
    private String display;

    public MovieDetailCat(String _id, String name, String display ) {
        this._id = _id;
        this.name = name;
        this.display = display;
    }

    public String get_id() {
        return _id;
    }

    public void set_id(String _id) {
        this._id = _id;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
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

    @Override
    public String toString() {
        return "MovieDetailCat{" +
                "_id='" + _id + '\'' +
                ", name='" + name + '\'' +
                '}';
    }
}
