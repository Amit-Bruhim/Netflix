package com.example.netflix_android.Activities;

import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;
import android.provider.MediaStore;
import android.widget.Button;
import android.widget.ImageView;

import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.appcompat.app.AppCompatActivity;

import com.example.netflix_android.ViewModels.SignUpViewModel;
import com.example.netflix_android.databinding.ActivitySignUpFormBinding;
import com.example.netflix_android.requests_and_responses.RegisterRequest;
import com.example.netflix_android.util;

public class SignUpForm extends AppCompatActivity {

    // create binding variable
    private ActivitySignUpFormBinding binding;
    private SignUpViewModel signUpViewModel;
    private ActivityResultLauncher<Intent> imageResultLauncher;
    private ImageView targetImageView;
    private android.net.Uri imageUri;

    public void pickImage() {
        imageResultLauncher.launch(new Intent(Intent.ACTION_PICK, MediaStore.Images.Media.EXTERNAL_CONTENT_URI));
    }
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Initialize the binding
        binding = ActivitySignUpFormBinding.inflate(getLayoutInflater());
        // load the views in the layout, binding.getRoot() returns the activity layout
        setContentView(binding.getRoot());
        SignUpViewModel signUpViewModel = new SignUpViewModel();


        imageResultLauncher = registerForActivityResult(
                new ActivityResultContracts.StartActivityForResult(),
                result -> {
                    if (result.getResultCode() == Activity.RESULT_OK && result.getData() != null) {
                        Intent data = result.getData();
                        imageUri = data.getData();
                    }
                });


        // navigate back button
        ImageView btnBack = binding.backButton1;
        btnBack.setOnClickListener(v -> {
            Intent i = new Intent(this, MainActivity.class);
            startActivity(i);
        });

        binding.pickImage.setOnClickListener(v -> {
                pickImage();
        });

        Button btnSignUp = binding.button;
        signUpViewModel.getValue().observe(this, signUpResponse -> {
            if (signUpResponse == 1) {
                // Navigate to log in
                Intent i = new Intent(this, LogInForm.class);
                startActivity(i);
            } else if (signUpResponse == -1) {
                signUpViewModel.getValue().setValue(0);
            }
        });

        btnSignUp.setOnClickListener(v -> {
            RegisterRequest registerRequest = new RegisterRequest(
                    binding.editText8.getText().toString(),
                    binding.editText2.getText().toString(),
                    binding.editText4.getText().toString(),
                    binding.editText6.getText().toString()
            );
            if(imageUri!=null){
                registerRequest.setPhoto(util.imageUriToBase64(this, imageUri));
            }
            signUpViewModel.register(registerRequest);
        });
    }
}

