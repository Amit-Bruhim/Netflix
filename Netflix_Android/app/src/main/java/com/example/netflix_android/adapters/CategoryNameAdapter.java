package com.example.netflix_android.adapters;

import android.content.Context;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;

import com.example.netflix_android.Entities.Category;
import com.example.netflix_android.R;

import java.util.List;

public class CategoryNameAdapter extends RecyclerView.Adapter<CategoryNameAdapter.CategoryViewHolder> {

    private List<Category> categories;
    private Context context;

    public CategoryNameAdapter(Context context, List<Category> categories){
        this.context = context;
        this.categories = categories;
    }

    @NonNull
    @Override
    public CategoryViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(context).inflate(R.layout.category_item, parent, false);
        return new CategoryViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull CategoryViewHolder holder, int position) {
        Category category = categories.get(position);
        holder.CategoryName.setText(category.getName());
    }

    public void SetData(List<Category> newCategories) {
        this.categories = newCategories;
        notifyDataSetChanged();
    }

    @Override
    public int getItemCount() {
        return categories.size();
    }

    public static class CategoryViewHolder extends RecyclerView.ViewHolder {

        TextView CategoryName;

        public CategoryViewHolder(View itemView) {
            super(itemView);
            CategoryName = itemView.findViewById(R.id.categoryTitle);
        }
    }
}
