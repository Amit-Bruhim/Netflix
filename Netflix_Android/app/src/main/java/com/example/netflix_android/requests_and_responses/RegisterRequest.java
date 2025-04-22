package com.example.netflix_android.requests_and_responses;

public class RegisterRequest {
    private String name;
    private String username;
    private String password;
    private String confirmPassword;

    public void setPhoto(String photo) {
        this.photo = photo;
    }

    private String photo;

    public RegisterRequest(String name, String username, String password, String confirmPassword, String photo) {
        this.name = name;
        this.username = username;
        this.password = password;
        this.confirmPassword = confirmPassword;
        this.photo = photo;
    }

    public RegisterRequest(String name, String username, String password, String confirmPassword) {
        this.name = name;
        this.username = username;
        this.password = password;
        this.confirmPassword = confirmPassword;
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

    public String getConfirmPassword() {
        return confirmPassword;
    }

    public String getPhoto() {
        return photo;
    }
}

