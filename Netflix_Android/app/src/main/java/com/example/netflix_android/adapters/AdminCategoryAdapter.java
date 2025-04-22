package com.example.netflix_android.adapters;

import android.content.Context;
import android.content.Intent;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import com.example.netflix_android.Activities.EditCategoryActivity;
import com.example.netflix_android.Entities.Category;
import com.example.netflix_android.Entities.HomePageMovieByCat;
import com.example.netflix_android.R;

import java.util.ArrayList;
import java.util.List;

public class AdminCategoryAdapter extends RecyclerView.Adapter<AdminCategoryAdapter.CategoryViewHolder> {

    private List<Category> categories;
    private Context context;

    public AdminCategoryAdapter(Context context) {
        categories=new ArrayList<>();
        this.context = context;
    }

    public void setCategories(List<Category> categories) {
        this.categories = categories;
        notifyDataSetChanged();
    }

    @NonNull
    @Override
    public AdminCategoryAdapter.CategoryViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(context).inflate(R.layout.manage_categories_item, parent, false);
        return new AdminCategoryAdapter.CategoryViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull AdminCategoryAdapter.CategoryViewHolder holder, int position) {
        Category item = categories.get(position);
        holder.CategoryName.setText(item.getName());
        holder.itemView.setOnClickListener(v -> {
            Intent intent = new Intent(context, EditCategoryActivity.class);
            intent.putExtra("categoryId", item.get_id());
            intent.putExtra("categoryName", item.getName());
            intent.putExtra("categoryPromoted", item.isPromoted());
            context.startActivity(intent);
        });

    }

    @Override
    public int getItemCount() {
        return categories.size();
    }
    public static class CategoryViewHolder extends RecyclerView.ViewHolder {

        TextView CategoryName;


        public CategoryViewHolder(View itemView) {
            super(itemView);

            CategoryName = itemView.findViewById(R.id.category_item);
             }
    }
}