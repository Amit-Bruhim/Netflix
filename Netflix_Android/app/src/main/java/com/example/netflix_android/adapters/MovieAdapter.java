package com.example.netflix_android.adapters;

import android.content.Context;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.ImageView;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;

import com.bumptech.glide.Glide;
import com.bumptech.glide.load.engine.DiskCacheStrategy;
import com.example.netflix_android.Entities.HomePageMovieByCat;
import com.example.netflix_android.Entities.MovieDetailCat;
import com.example.netflix_android.GlideApp;
import com.example.netflix_android.MyGlideModule;
import com.example.netflix_android.R;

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
//        holder.movieImage.setImageResource(R.drawable.the_dictator);
        String s = movie.getDisplayFromServer();

        GlideApp.with(context)
                .load(movie.getDisplayFromServer())
                .circleCrop()
                .into(holder.movieImage);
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
