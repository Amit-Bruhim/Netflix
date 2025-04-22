<?xml version="1.0" encoding="utf-8"?>
<androidx.constraintlayout.widget.ConstraintLayout xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    xmlns:tools="http://schemas.android.com/tools"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:padding="16dp">

    <ScrollView
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:padding="16dp">

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:orientation="vertical">

            <ImageView
                android:id="@+id/backButton"
                android:layout_width="56dp"
                android:layout_height="62dp"
                android:layout_marginTop="25dp"
                android:layout_marginEnd="16dp"
                android:clickable="true"
                android:contentDescription="Back"
                android:focusable="true"
                app:layout_constraintEnd_toEndOf="parent"
                app:layout_constraintTop_toTopOf="parent"
                app:srcCompat="@drawable/baseline_arrow_back_24"
                app:tint="@android:color/black" />


            <Spinner
                android:id="@+id/spinnerMovies"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:layout_marginBottom="16dp" />

            <!-- Movie Name -->
            <EditText
                android:id="@+id/etName"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:hint="Movie Name" />

            <!-- Year -->
            <EditText
                android:id="@+id/etYear"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:hint="Year"
                android:inputType="number" />

            <!-- Duration (minutes) -->
            <EditText
                android:id="@+id/etMinutes"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:hint="Duration (Minutes)"
                android:inputType="number" />

            <!-- Description -->
            <EditText
                android:id="@+id/etDescription"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:gravity="top"
                android:hint="Description"
                android:inputType="textMultiLine"
                android:minLines="3" />

            <!-- Categories -->
            <TextView
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:layout_marginTop="16dp"
                android:text="Categories:"
                android:textStyle="bold" />

            <LinearLayout
                android:id="@+id/categoriesContainer"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:orientation="vertical" />

            <!-- Actors -->
            <EditText
                android:id="@+id/etActors"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:hint="Actors (comma separated)" />

            <!-- Choose Image Button -->
            <Button
                android:id="@+id/btnChooseImage"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:text="Choose Image" />

            <!-- Image status -->
            <TextView
                android:id="@+id/tvSelectedImage"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:text="No image selected" />

            <!-- Choose Video Button -->
            <Button
                android:id="@+id/btnChooseVideo"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:text="Choose Video" />

            <!-- Video status -->
            <TextView
                android:id="@+id/tvSelectedVideo"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:text="No video selected" />

            <!-- Update Button -->
            <Button
                android:id="@+id/btnUpdateMovie"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:layout_marginTop="24dp"
                android:background="@android:color/holo_blue_dark"
                android:text="Update Movie"
                android:textColor="@android:color/white" />
        </LinearLayout>
    </ScrollView>
</androidx.constraintlayout.widget.ConstraintLayout>