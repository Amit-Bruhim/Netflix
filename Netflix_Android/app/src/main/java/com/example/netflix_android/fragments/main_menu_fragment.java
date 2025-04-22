package com.example.netflix_android.fragments;

import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Bundle;
import android.util.Log;
import android.view.LayoutInflater;
import android.view.MenuInflater;
import android.view.MenuItem;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Button;
import android.widget.EditText;
import android.widget.ImageButton;
import android.widget.ImageView;
import android.widget.PopupMenu;

import androidx.appcompat.app.AppCompatDelegate;
import androidx.fragment.app.Fragment;

import com.example.netflix_android.Activities.CategoriesAdminPage;
import com.example.netflix_android.Activities.ChooseCategory;
import com.example.netflix_android.Activities.HomePage;
import com.example.netflix_android.Activities.MainActivity;
import com.example.netflix_android.Activities.MoviesAdminPage;
import com.example.netflix_android.Activities.SearchPage;
import com.example.netflix_android.GlobalVars;
import com.example.netflix_android.ImageLoaderTask;
import com.example.netflix_android.R;
import com.example.netflix_android.WebService.ApiHelper;

public class main_menu_fragment extends Fragment {

    private boolean nightMode;

    private Button themeToggleBtn;
    private Button searchBtn;
    private Button confirmSearchBtn;
    private EditText searchEditText;

    private ImageButton menuBtn;
    private ImageView userProfileImage;
    private SharedPreferences sharedPreferences;
    private SharedPreferences.Editor editor;
    private boolean isSearchLayoutVisible = false;

    public main_menu_fragment() {

    }

    @Override
    public View onCreateView(LayoutInflater inflater, ViewGroup container,
                             Bundle savedInstanceState) {
        // Inflate the layout for this fragment
        View rootView = inflater.inflate(R.layout.fragment_main_menu, container, false);

        userProfileImage = rootView.findViewById(R.id.movieImage);
        String userProfileImageUrl = "avatar1";
        if(GlobalVars.getCurrentUser() != null && GlobalVars.getCurrentUser().getProfileImageFromServer() != null) {
            userProfileImageUrl = GlobalVars.getCurrentUser().getProfileImageFromServer();
        }
        Log.d("UserProfileImage", "Image URL: " + userProfileImageUrl);
        new ImageLoaderTask(userProfileImage).execute(userProfileImageUrl);
        themeToggleBtn = rootView.findViewById(R.id.themeToggleBtn);
        searchBtn = rootView.findViewById(R.id.searchBtn);
        confirmSearchBtn = rootView.findViewById(R.id.confirmSearchBtn);
        ImageButton menuBtn = rootView.findViewById(R.id.menuButton);
        searchEditText = rootView.findViewById(R.id.searchEditText);
        View searchLayout = rootView.findViewById(R.id.searchLayout);
        // DARK MODE
        Context context = ApiHelper.context;
        sharedPreferences = context.getSharedPreferences("MODE", Context.MODE_PRIVATE);
        nightMode = sharedPreferences.getBoolean("nightMode", false);

        if (nightMode) {
            AppCompatDelegate.setDefaultNightMode(AppCompatDelegate.MODE_NIGHT_NO);
        } else {
            AppCompatDelegate.setDefaultNightMode(AppCompatDelegate.MODE_NIGHT_YES);
        }
        themeToggleBtn.setOnClickListener(view -> {
            if (nightMode) {
                AppCompatDelegate.setDefaultNightMode(AppCompatDelegate.MODE_NIGHT_YES);
                editor = sharedPreferences.edit();
                editor.putBoolean("nightMode", false);
            } else {
                AppCompatDelegate.setDefaultNightMode(AppCompatDelegate.MODE_NIGHT_NO);
                editor = sharedPreferences.edit();
                editor.putBoolean("nightMode", true);
            }
            editor.apply();
        });
        // DARK MODE

        confirmSearchBtn.setOnClickListener(v -> {
            String query = searchEditText.getText().toString();

            Intent intent = new Intent(getContext(), SearchPage.class);
            intent.putExtra("query", query);
            startActivity(intent);
        });

        searchBtn.setOnClickListener(v -> {
            if (isSearchLayoutVisible) {
                searchLayout.setVisibility(View.GONE);
            } else {
                searchLayout.setVisibility(View.VISIBLE);
            }
            isSearchLayoutVisible = !isSearchLayoutVisible;

        });

        menuBtn.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                showPopupMenu(v);
            }
        });
        return rootView;

    }
        private void showPopupMenu(View view) {
            PopupMenu popupMenu = new PopupMenu(getContext(), view);
            MenuInflater inflater = popupMenu.getMenuInflater();
            popupMenu.getMenu().add("Home");
            popupMenu.getMenu().add("Categories");
            if(GlobalVars.getCurrentUser().isAdmin()){
                popupMenu.getMenu().add("Manage Movies");
                popupMenu.getMenu().add("Manage Categories");
            }
            popupMenu.getMenu().add("Logout");

            popupMenu.setOnMenuItemClickListener(new PopupMenu.OnMenuItemClickListener() {
                @Override
                public boolean onMenuItemClick(MenuItem item) {
                    if (item.getTitle().equals("Categories")) {
                        Intent intent = new Intent(getContext(), ChooseCategory.class);
                        startActivity(intent);
                        return true;
                    } else if (item.getTitle().equals("Logout")) {
                        GlobalVars.Logout();
                        Intent intent = new Intent(getContext(), MainActivity.class);
                        startActivity(intent);
                        return true;
                    }
                    else if (item.getTitle().equals("Manage Movies")) {
                        Intent intent = new Intent(getContext(), MoviesAdminPage.class);
                        startActivity(intent);
                        return true;
                    }
                    else if (item.getTitle().equals("Manage Categories")) {
                        Intent intent = new Intent(getContext(), CategoriesAdminPage.class);
                        startActivity(intent);
                        return true;
                    }
                    else if (item.getTitle().equals("Home")) {
                        Intent intent = new Intent(getContext(), HomePage.class);
                        startActivity(intent);
                        return true;
                    }
                    return false;
                }
            });

            popupMenu.show();
        }




}
