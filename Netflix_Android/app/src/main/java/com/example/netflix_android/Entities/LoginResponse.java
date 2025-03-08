package com.example.netflix_android.Entities;

public class LoginResponse {

    public String token;
    public String userId;
    public boolean isAdmin;

    public LoginResponse(String token, String userId, boolean isAdmin) {
        this.token = token;
        this.userId = userId;
        this.isAdmin = isAdmin;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public boolean getAdmin() {
        return isAdmin;
    }

    public void setAdmin(boolean admin) {
        isAdmin = admin;
    }

    @Override
    public String toString() {
        return "LoginResponse{" +
                "token='" + token + '\'' +
                ", userId='" + userId + '\'' +
                ", isAdmin=" + isAdmin +
                '}';
    }
}
