package com.example.netflix_android.Entities;

public class Category {
    private String _id;
    private String name;
    private boolean promoted;

    public Category(String _id, String name, boolean promoted) {
        this._id = _id;
        this.name = name;
        this.promoted = promoted;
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

    public boolean isPromoted() {
        return promoted;
    }

    public void setPromoted(boolean promoted) {
        this.promoted = promoted;
    }

    @Override
    public String toString() {
        return "Category{" +
                "_id='" + _id + '\'' +
                ", name='" + name + '\'' +
                ", promoted=" + promoted +
                '}';
    }
}
