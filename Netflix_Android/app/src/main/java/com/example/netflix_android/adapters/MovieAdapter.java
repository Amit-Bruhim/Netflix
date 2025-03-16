package com.example.netflix_android.adapters;

import android.content.Context;
import android.content.Intent;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.ImageView;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;

import com.bumptech.glide.Glide;
import com.bumptech.glide.load.engine.DiskCacheStrategy;
import com.example.netflix_android.Activities.MovieDetails;
import com.example.netflix_android.Entities.HomePageMovieByCat;
import com.example.netflix_android.Entities.MovieDetailCat;
import com.example.netflix_android.GlideApp;
import com.example.netflix_android.ImageLoaderTask;
import com.example.netflix_android.MyGlideModule;
import com.example.netflix_android.R;
import com.example.netflix_android.util;

import java.util.List;

public class MovieAdapter extends RecyclerView.Adapter<MovieAdapter.MovieViewHolder> {
    private List<MovieDetailCat> movieList;
    private Context context;

    public MovieAdapter(Context context, List<MovieDetailCat> movieList) {
        this.context = context;
        this.movieList = movieList;
    }

    @NonNull
    @Override
    public MovieViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(context).inflate(R.layout.category_movie_item, parent, false);
        return new MovieViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull MovieViewHolder holder, int position) {
        MovieDetailCat movie = movieList.get(position);
//        holder.movieTitle.setText(movie.getName());
//        holder.movieImage.setImageDrawable(util.LoadImageFromWebOperations("https://i0.wp.com/www.heyuguys.com/images/2012/02/The-Dictator-poster-2.jpg?w=500&ssl=1"));
        new ImageLoaderTask(holder.movieImage).execute(movie.getDisplayFromServer());
        String s = movie.getDisplayFromServer();

        holder.movieImage.setOnClickListener(v -> {
            Intent intent = new Intent(context, MovieDetails.class);
            intent.putExtra("movieId", movie.get_id());
            context.startActivity(intent);
        });

//        GlideApp.with(context)
//                .load("https://i0.wp.com/www.heyuguys.com/images/2012/02/The-Dictator-poster-2.jpg?w=500&ssl=1")
////                .load(movie.getDisplayFromServer())
//                .circleCrop()
//                .into(holder.movieImage);
    }

    @Override
    public int getItemCount() {
        return movieList.size();
    }


    public static class MovieViewHolder extends RecyclerView.ViewHolder {
        ImageView movieImage;
        TextView movieTitle;

        public MovieViewHolder(View itemView) {
            super(itemView);
            movieImage = itemView.findViewById(R.id.movieImage);
//            movieTitle = itemView.findViewById(R.id.movieTitle);
        }
    }

}
