package com.example.netflix_android.fragments;

import android.os.Bundle;
import android.util.Log;
import android.view.LayoutInflater;
import android.view.MenuInflater;
import android.view.MenuItem;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Button;
import android.widget.ImageButton;
import android.widget.ImageView;
import android.widget.PopupMenu;
import android.widget.TextView;

import androidx.fragment.app.Fragment;

import com.example.netflix_android.GlobalVars;
import com.example.netflix_android.ImageLoaderTask;
import com.example.netflix_android.R;

public class main_menu_fragment extends Fragment {


    private Button themeToggleBtn;
    private Button searchBtn;
    private ImageButton menuBtn;
    private ImageView userProfileImage;

    public main_menu_fragment() {

    }

    @Override
    public View onCreateView(LayoutInflater inflater, ViewGroup container,
                             Bundle savedInstanceState) {
        // Inflate the layout for this fragment
        View rootView = inflater.inflate(R.layout.fragment_main_menu, container, false);

        userProfileImage = rootView.findViewById(R.id.movieImage);
        String userProfileImageUrl = GlobalVars.getCurrentUser().getProfileImageFromServer();
        Log.d("UserProfileImage", "Image URL: " + userProfileImageUrl);
        new ImageLoaderTask(userProfileImage).execute(userProfileImageUrl);
        themeToggleBtn = rootView.findViewById(R.id.themeToggleBtn);
        searchBtn = rootView.findViewById(R.id.searchBtn);
        ImageButton menuBtn = rootView.findViewById(R.id.menuButton);


        themeToggleBtn.setOnClickListener(v -> {

        });

        searchBtn.setOnClickListener(v -> {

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
            popupMenu.getMenu().add("categories");
            if(GlobalVars.getCurrentUser().isAdmin()){
                popupMenu.getMenu().add("manage movies");
                popupMenu.getMenu().add("manage categories");
            }
            popupMenu.getMenu().add("logout");

            popupMenu.setOnMenuItemClickListener(new PopupMenu.OnMenuItemClickListener() {
                @Override
                public boolean onMenuItemClick(MenuItem item) {
                    return true;
                }
            });

            popupMenu.show();
        }




}
