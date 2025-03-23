package com.example.netflix_android;

import android.graphics.drawable.Drawable;
import android.os.AsyncTask;
import android.widget.ImageView;
import java.io.InputStream;
import java.net.URL;

public class ImageLoaderTask extends AsyncTask<String, Void, Drawable> {
    private ImageView imageView;

    public ImageLoaderTask(ImageView imageView) {
        this.imageView = imageView;
    }

    @Override
    protected Drawable doInBackground(String... urls) {
        String imageUrl = urls[0];
        try {
            InputStream is = (InputStream) new URL(imageUrl).getContent();
            return Drawable.createFromStream(is, "src name");
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }

    @Override
    protected void onPostExecute(Drawable result) {
        if (result != null) {
            imageView.setImageDrawable(result);
        }
    }
}
