import React, { useState, useEffect } from "react";
import "./MovieForm.css";

function MovieForm({ initialData = {}, categories = [], onSubmit }) {
    const [movieData, setMovieData] = useState({
        name: initialData.name || "",
        year: initialData.year || "",
        minutes: initialData.minutes || "",
        description: initialData.description || "",
        video: initialData.video || "",
        categories: initialData.categories || [],
        actors: initialData.actors || [""],
        display: initialData.display || null,
    });

    // Handle text field changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setMovieData({ ...movieData, [name]: value });
    };

    // Handle category selection
    const handleCategoryChange = (e) => {
        const options = Array.from(e.target.selectedOptions);
        const selectedCategories = options.map((option) => option.value);
        setMovieData({ ...movieData, categories: selectedCategories });
    };

    // Handle file upload
    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                setMovieData({ ...movieData, display: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleVideUpload = async (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                setMovieData({ ...movieData, video: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };


    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit(movieData);
            }}
        >
            <label>Movie Name:</label>
            <input
                type="text"
                name="name"
                value={movieData.name}
                onChange={handleChange}
                required
            />

            <label>Year:</label>
            <input
                type="number"
                name="year"
                value={movieData.year}
                onChange={handleChange}
                required
            />

            <label>Duration (Minutes):</label>
            <input
                type="number"
                name="minutes"
                value={movieData.minutes}
                onChange={handleChange}
            />

            <label>Description:</label>
            <textarea
                name="description"
                value={movieData.description}
                onChange={handleChange}
            />

            <label>Categories:</label>
            <div className="categories-list">
                {categories.map((cat) => (
                    <div key={cat._id} className="category-checkbox">
                        <input
                            type="checkbox"
                            id={`category-${cat._id}`}
                            value={cat._id}
                            checked={movieData.categories.includes(cat._id)}
                            onChange={(e) => {
                                const selectedCategories = movieData.categories.includes(cat._id)
                                    ? movieData.categories.filter((id) => id !== cat._id)
                                    : [...movieData.categories, cat._id];
                                setMovieData({ ...movieData, categories: selectedCategories });
                            }}
                        />
                        <label htmlFor={`category-${cat._id}`}>{cat.name}</label>
                    </div>
                ))}
            </div>


            <label>Actors:</label>
            {movieData.actors.map((actor, index) => (
                <div key={index}>
                    <input
                        type="text"
                        value={actor}
                        onChange={(e) => {
                            const newActors = [...movieData.actors];
                            newActors[index] = e.target.value;
                            setMovieData({ ...movieData, actors: newActors });
                        }}
                    />
                    {movieData.actors.length > 1 && (
                        <button
                            type="button"
                            onClick={() =>
                                setMovieData({
                                    ...movieData,
                                    actors: movieData.actors.filter(
                                        (_, i) => i !== index
                                    ),
                                })
                            }
                        >
                            Remove
                        </button>
                    )}
                </div>
            ))}
            <button
                type="button"
                onClick={() =>
                    setMovieData({
                        ...movieData,
                        actors: [...movieData.actors, ""],
                    })
                }
            >
                Add Actor
            </button>
            <label>Display Image:</label>
            <input type="file" id="Display" name="Display" accept='image/*'
                onChange={handleFileUpload} />

            <label>Video URL:</label>
            {/* 
            <input
                type="url"
                name="video"
                value={movieData.video}
                onChange={handleVideUpload}
            /> */}
            <input type="file" id="video" name="Video" accept='videp/*'
                onChange={handleVideUpload} />

            {/* {movieData.display && (
                <img src={movieData.display} alt="Selected" />
            )} */}

            <button type="submit">Submit</button>
        </form>
    );
}

export default MovieForm;
