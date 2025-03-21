package com.example.netflix_android;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.drawable.Drawable;
import android.net.Uri;
import android.provider.MediaStore;
import android.util.Base64;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.URL;

public class util {
    public static int VIDEO_TYPE = 1;
    public static int IMAGE_TYPE = 2;

    public static String imageUriToBase64(Context context, Uri filePath) {
        return bitmapToBase64(imageUriToBitmap(context, filePath), util.IMAGE_TYPE);
    }

    public static String bitmapToBase64(Bitmap bitmap, int type) {
        ByteArrayOutputStream stream = new ByteArrayOutputStream();
        bitmap.compress(Bitmap.CompressFormat.PNG, 100, stream);
        byte[] byteArray = stream.toByteArray();
        String data = Base64.encodeToString(byteArray, Base64.DEFAULT);
        String filePostfix = type == IMAGE_TYPE ? "png" : type == VIDEO_TYPE ? "mp4" : null;
        String typeString = type == IMAGE_TYPE ? "image" : type == VIDEO_TYPE ? "video" : null;
        return "data:" + typeString + "/" + filePostfix + ";base64," + data;
    }

    public static Bitmap imageUriToBitmap(Context context, Uri filePath) {
        Bitmap bitmap;
        try {
            bitmap = MediaStore.Images.Media.getBitmap(context.getContentResolver(), filePath);
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
        return bitmap;
    }
    public static Drawable LoadImageFromWebOperations(String url) {
        try {
            InputStream is = (InputStream) new URL(url).getContent();
            Drawable d = Drawable.createFromStream(is, "src name");
            return d;
        } catch (Exception e) {
            return null;
        }
    }
}
