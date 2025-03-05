package com.example.netflix_android;

import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.widget.Button;

import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

import com.example.netflix_android.databinding.ActivityMainBinding;

public class MainActivity extends AppCompatActivity {

    // create binding variable
    private ActivityMainBinding binding;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Initialize the binding
        binding = ActivityMainBinding.inflate(getLayoutInflater());
        // load the views in the layout, binding.getRoot() returns the activity layout
        setContentView(binding.getRoot());


        // navigate when clicking on "Log In" button
        // use the binding to access views
        Button btnLogin = binding.button1;
        btnLogin.setOnClickListener(v -> {
            Intent i = new Intent(this, LogInForm.class);
            startActivity(i);
        });

        // navigate when clicking on "Join Now" button
        // use the binding to access views
        Button btnJoinNow = binding.button2;;
        btnJoinNow.setOnClickListener(v -> {
            Intent i = new Intent(this, SignUpForm.class);
            startActivity(i);
        });
    }
}