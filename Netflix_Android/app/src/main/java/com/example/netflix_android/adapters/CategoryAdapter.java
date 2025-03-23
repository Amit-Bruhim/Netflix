package com.example.netflix_android.adapters;

import android.content.Context;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.ImageView;
import android.widget.TextView;
import com.example.netflix_android.Entities.HomePageMovieByCat;

import androidx.annotation.NonNull;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import com.example.netflix_android.R;

import java.util.ArrayList;
import java.util.List;

public class CategoryAdapter extends RecyclerView.Adapter<CategoryAdapter.CategoryViewHolder> {
    private List<HomePageMovieByCat> categories;
    private Context context;

    public CategoryAdapter(Context context){
        categories = new ArrayList<>();
        this.context = context;
    }
    @NonNull
    @Override
    public CategoryViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(context).inflate(R.layout.category_item, parent, false);
        return new CategoryViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull CategoryViewHolder holder, int position) {
        HomePageMovieByCat item = categories.get(position);
        holder.CategoryName.setText(item.getCat_name());
        MovieAdapter movieAdapter = new MovieAdapter(context, item.getMovies());
        holder.MoviesList.setAdapter(movieAdapter);
    }

    public void SetData(List<HomePageMovieByCat> categories){
        this.categories = categories;
        this.notifyDataSetChanged();

    }

    @Override
    public int getItemCount() {
        return categories.size();
    }

    public static class CategoryViewHolder extends RecyclerView.ViewHolder {
        RecyclerView MoviesList;
        TextView CategoryName;


        public CategoryViewHolder(View itemView) {
            super(itemView);
            MoviesList = itemView.findViewById(R.id.recyclerView);
            CategoryName = itemView.findViewById(R.id.categoryTitle);
            MoviesList.setLayoutManager(new LinearLayoutManager(itemView.getContext(), LinearLayoutManager.HORIZONTAL, false));
        }
    }
}
