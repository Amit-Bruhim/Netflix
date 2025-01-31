import React, { useState, useEffect } from "react";
import MovieForm from "./MovieForm/MovieForm";


function MoviePanel({ movies, setMovies, categories }) {
    const [selectedMovie, setSelectedMovie] = useState("");
    const [movieAction, setMovieAction] = useState("");

    const fetchMovies = async () => {
        try {
            const token = localStorage.getItem("token")
            const response = await fetch("http://localhost:5000/api/movies/getAll",

                {
                    headers: { "Content-Type": "application/json", "Authorization": token }
                }
            );
            if (response.ok) {
                const data = await response.json();
                setMovies(data);
            } else {
                console.error("Failed to fetch movies");
            }
        } catch (error) {
            console.error("Error fetching movies:", error);
        }
    };
    

    return (
        <div className="movies-panel">
            <h2>Manage Movies</h2>
            <div className="action-buttons">
                <button onClick={() => setMovieAction("add")}>Add Movie</button>
                <button onClick={() => setMovieAction("change")}>Change Movie</button>
                <button onClick={() => setMovieAction("delete")}>Delete Movie</button>
            </div>

            {movieAction === "add" && (
                <MovieForm
                    categories={categories} // Pass categories to MovieForm
                    onSubmit={async (newMovie) => {
                        try {
                            const token = localStorage.getItem("token")
                            const response = await fetch(
                                "http://localhost:5000/api/movies",
                                {
                                    method: "POST",
                                    headers: { "Content-Type": "application/json","authorization": token },
                                    body: JSON.stringify(newMovie),
                                }
                            );
                            if (response.ok) {
                                await fetchMovies();
                                alert("Movie added successfully!");
                            } else {
                                const error = await response.json();
                                alert(`${error.message}!`);
                            }
                        } catch (error) {
                            console.error("Error adding movie:", error);
                        }
                    }}
                />
            )}

            {movieAction === "change" && (
                <>
                    <select
                        value={selectedMovie}
                        onChange={(e) => setSelectedMovie(e.target.value)}
                    >
                        <option value="">Select a movie</option>
                        {movies.map((mov) => (
                            <option key={mov._id} value={mov._id}>
                                {mov.name}
                            </option>
                        ))}
                    </select>
                    {selectedMovie && (
                        <MovieForm
                            key={selectedMovie}
                            categories={categories} // Pass categories to MovieForm
                            initialData={movies.find((mov) => mov._id === selectedMovie)}
                            onSubmit={async (updatedMovie) => {
                                try {
                                    const token = localStorage.getItem("token")
                                    const response = await fetch(
                                        `http://localhost:5000/api/movies/${selectedMovie}`,
                                        {
                                            method: "PUT",
                                            headers: { "Content-Type": "application/json", "Authorization": token },
                                            body: JSON.stringify(updatedMovie),
                                        }
                                    );
                                    if (response.ok) {
                                        setMovies(
                                            movies.map((mov) =>
                                                mov._id === selectedMovie
                                                    ? { ...mov, ...updatedMovie }
                                                    : mov
                                            )
                                        );
                                        alert("Movie updated successfully!");
                                        setSelectedMovie("");
                                        setMovieAction("");
                                    } else {
                                        const error = await response.json();
                                        alert(`${error.message}!`);
                                    }
                                } catch (error) {
                                    console.error("Error updating movie:", error);
                                }
                            }}
                        />
                    )}
                </>
            )}
            {movieAction === "delete" && (
    <div>
        <h3>Select a movie to delete:</h3>
        <select
            value={selectedMovie}
            onChange={(e) => setSelectedMovie(e.target.value)}
        >
            <option value="">Select a movie</option>
            {movies.map((mov) => (
                <option key={mov._id} value={mov._id}>
                    {mov.name}
                </option>
            ))}
        </select>
        {selectedMovie && (
            <button
                onClick={async () => {
                    try {
                        const token = localStorage.getItem("token")
                        const response = await fetch(
                            `http://localhost:5000/api/movies/${selectedMovie}`,
                            { method: "DELETE",
                                headers: { "Content-Type": "application/json" , "Authorization": token } }
                        );
                        if (response.ok) {
                            setMovies(movies.filter((mov) => mov._id !== selectedMovie));
                            setSelectedMovie("");
                            alert("Movie deleted successfully!");
                        } else {
                            const error = await response.json();
                            alert(`${error.message}!`);
                        }
                    } catch (error) {
                        console.error("Error deleting movie:", error);
                        alert("An error occurred while trying to delete the movie.");
                    }
                }}
            >
                Confirm Delete
            </button>
        )}
    </div>
)}
        </div>
    );
}

export default MoviePanel;