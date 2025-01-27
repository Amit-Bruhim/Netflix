import React, { useEffect, useState } from 'react';
import './Search.css';
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

function Search({ currentUser }) {
    // State for search results
    const [searchResults, setSearchResults] = useState([]);
    const { query } = useParams();

    // Fetch search results
    useEffect(() => {
        const fetchSearchResults = async () => {
            try {
                const token = localStorage.getItem("token")
                const response = await fetch(`http://localhost:5000/api/movies/search/${query}`, {
                    headers: { "Content-Type": "application/json", "Authorization": token }
                });
                if (!response.ok) {
                    console.log('Failed to fetch search results');
                    return;
                }
                const data = await response.json();
                setSearchResults(data);
            } catch (error) {
                console.error('Error fetching search results:', error);
            }
        };

        fetchSearchResults();
    }, [query, currentUser]);

    return (
        <div className="search-page">
            <Link to="/LogInHomePage" className="btn btn-lg btn-dark back-home-button-search">Back to Home</Link>
            <h1 className='Search-Headers'>Search Results for: "{query}"</h1>
            {searchResults.length > 0 ? (
                <div className="search-results-grid">
                    {searchResults.map((movie) => (
                        <Link to={`/movie/${movie._id}`} key={movie._id} className="movie-link">
                            <div className="movie-card">
                                <img
                                    src={
                                        movie.display 
                                            ? (movie.display.startsWith("data:image/") 
                                                ? movie.display 
                                                : `http://localhost:5000/display/${movie.display}`)
                                            : "http://localhost:5000/public/default-image.jpg" // Fallback image
                                    }
                                    alt={movie.name}
                                    className="search-movie-poster"
                                />
                                <div className="movie-info">
                                <h1 className='Search-Headers'>{movie.name}</h1>
                                    <p><strong><u>Genres:</u></strong> {movie.category_info.map(item=>item.name).join(", ")}</p>
                                    <p><strong><u>Year:</u></strong> {movie.year}</p>
                                    <p><strong><u>Description:</u></strong> {movie.description}</p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <p>No results found for your search.</p>
            )}
        </div>
    );
}

export default Search;
