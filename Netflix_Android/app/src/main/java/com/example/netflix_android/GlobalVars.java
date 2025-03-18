package com.example.netflix_android;

import android.content.Context;
import android.content.Intent;

import com.example.netflix_android.Entities.User;

public class GlobalVars {
    // our global vars
    private static String currentUserId;
    private static User currentUser;
    private static String token;
    private static boolean isAdmin;
    private static GlobalVars instance;

    public static User getCurrentUser() {
        return currentUser;
    }
    public static void setCurrentUser(User user)  {
        currentUser = user;
    }

    public static void setToken(String newToken) {
        token = newToken;
    }

    public static boolean getIsAdmin() {
        return isAdmin;
    }

    public static void setIsAdmin(boolean isAdmin_Status) {
        isAdmin = isAdmin_Status;
    }

    public static boolean isLogged(){ return token != null; }

    public static String getTokenHeader() {
        return token != null ? "Bearer " + token : null;
    }

    public static synchronized GlobalVars getInstance() {
        if (instance == null) {
            instance = new GlobalVars();
        }
        return instance;
    }

    public static String getCurrentUserId() {
        return currentUserId;
    }

    public static void setCurrentUserId(String currentUserId) {
        GlobalVars.currentUserId = currentUserId;
    }


    public static void Logout() {
        GlobalVars instance = GlobalVars.getInstance();
        instance.token = null;
        instance.currentUserId = null;
        instance.isAdmin = false;
        // log out syntax - need to add
//        Context context = ContextApplication.context;
//        Intent intent = new Intent(context, SignIn.class);
//        intent.addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_NEW_TASK);
//        context.startActivity(intent);
    }

}