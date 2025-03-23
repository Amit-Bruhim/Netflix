package com.example.netflix_android.Entities;

import com.example.netflix_android.R;
import com.example.netflix_android.WebService.ApiHelper;

public class User {
    private String _id;
    private String name;
    private String username;
    private String photo = "/avatar1.png";
    private String password;
    private int cppId;
    private boolean isAdmin = false;


    public User(String _id, String name, String username, String password, String photo, boolean isAdmin, int cppId) {
        this._id = _id;
        this.name = name;
        this.username = username;
        this.password = password;
        this.photo = photo;
        this.isAdmin = isAdmin;
        this.cppId = cppId;
    }

    public User(String username, String password) {
        this.username = username;
        this.password = password;
    }

    public String get_id() {
        return _id;
    }

    public String getName() {
        return name;
    }

    public String getUsername() {
        return username;
    }

    public String getPassword() {
        return password;
    }

    public String getPhoto() {
        return photo;
    }

    public boolean isAdmin() {
        return isAdmin;
    }

    public void set_id(String _id) {
        this._id = _id;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public void setPhoto(String photo) {
        this.photo = photo;
    }

    public void setAdmin(boolean admin) {
        isAdmin = admin;
    }

    public String getProfileImageFromServer() {
        String baseUrl = ApiHelper.context.getString(R.string.baseUrlPictures);
        return baseUrl.endsWith("/") ? baseUrl + photo : baseUrl + "/" + photo;
        }

    @Override
    public String toString() {
        return "User{" +
                "_id='" + _id + '\'' +
                ", name='" + name + '\'' +
                ", username='" + username + '\'' +
                ", password='" + password + '\'' +
                ", photo='" + photo + '\'' +
                ", isAdmin=" + isAdmin +
                '}';
    }
}




