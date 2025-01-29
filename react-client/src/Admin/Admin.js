import React, { useState, useEffect } from "react";
import "./Admin.css";
import CategoryPanel from "./CategoryPanel/CategoryPanel";
import MoviePanel from "./MoviePanel/MoviePanel";
import { useNavigate } from 'react-router-dom';


function Admin() {
    const [categories, setCategories] = useState([]); // Dynamic categories
    const [movies, setMovies] = useState([]); // Dynamic movies
    const navigate = useNavigate();
    // Fetch categories and movies from the backend
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const token = localStorage.getItem("token")
                const response = await fetch("http://localhost:5000/api/categories",

                    {
                        headers: { "Content-Type": "application/json", "Authorization": token }
                    }
                );
                if (response.ok) {
                    const data = await response.json();
                    setCategories(data);
                } else {
                    console.error("Failed to fetch categories");
                }
            } catch (error) {
                console.error("Error fetching categories:", error);
            }
        };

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

        fetchCategories();
        fetchMovies();
    }, []);

    return (
        <div className="admin-container">
            {/* Header Section */}
            <header className="admin-header">
                <h1>Welcome Admin</h1>
                <button
                    className="home-button"
                    onClick={() => {
                        navigate('/LogInHomePage');
                    }}
                >
                    Back to Home
                </button>
            </header>

            {/* Panels Section */}
            <div className="panels-container">
                <CategoryPanel
                    categories={categories}
                    setCategories={setCategories}
                />
                <MoviePanel
                    movies={movies}
                    setMovies={setMovies}
                    categories={categories} // Pass categories to MoviePanel
                />
            </div>
        </div>
    );
}

export default Admin;
