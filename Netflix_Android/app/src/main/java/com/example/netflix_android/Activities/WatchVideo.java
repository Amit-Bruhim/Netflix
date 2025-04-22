package com.example.netflix_android.Activities;

import android.content.Intent;
import android.os.Bundle;
import android.widget.ImageView;
import android.widget.VideoView;

import androidx.appcompat.app.AppCompatActivity;

import com.example.netflix_android.databinding.ActivityWatchVideoBinding;

public class WatchVideo extends AppCompatActivity {

    private ActivityWatchVideoBinding binding;
    private String link;
    private ImageView backButton;
    private ImageView stopButton;
    private VideoView videoView;
    private boolean playing;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Initialize the binding
        binding = ActivityWatchVideoBinding.inflate(getLayoutInflater());
        // load the views in the layout, binding.getRoot() returns the activity layout
        setContentView(binding.getRoot());
        Intent intent = getIntent();
        link = intent.getStringExtra("link");
        backButton = binding.btnBack;
        stopButton = binding.btnPlayPause;
        videoView = binding.videoView;
        videoView.setVideoPath(link);
        videoView.setOnPreparedListener(mediaPlayer -> {
            mediaPlayer.start();
            playing=true;
        });
        backButton.setOnClickListener(l->{
            finish();
        });
        stopButton.setOnClickListener(l->{
            if(playing){
                this.videoView.pause();
                playing=false;
            }
            else{
                this.videoView.start();
                playing=true;
            }
        });
    }
}

