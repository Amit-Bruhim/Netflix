import React, { useEffect, useState } from 'react';
import './MovieDetails.css';
import { useParams, Link } from "react-router-dom";

function MovieDetails({ currentUser }) {
    const [movie, setMovie] = useState(null); // State for movie details
    const [categoryNames, setCategoryNames] = useState([]); // State for category names
    const [recommendations, setRecommendations] = useState([]); // State for recommended movies
    const { movieId } = useParams();
    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchMovieDetails = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/movies/${movieId}`, {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": token
                    }
                });
                if (!response.ok) {
                    console.error('Failed to fetch movie details');
                    return;
                }
                const movieData = await response.json();
                setMovie(movieData);
                setCategoryNames(movieData.categories.map(item => item.name));
            } catch (error) {
                console.error('Error fetching movie details:', error);
            }
        };

        const fetchRecommendations = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/movies/${movieId}/recommend`, {
                    headers: {
                        'user': currentUser._id || "678d0ab7a5cf16d85dae6c99",
                        "Authorization": token
                    }
                });
                if (response.ok) {
                    const recommendationData = await response.json();
                    setRecommendations(recommendationData);
                } else {
                    console.error('Failed to fetch recommendations');
                }
            } catch (error) {
                console.error('Error fetching recommendations:', error);
            }
        };

        fetchMovieDetails();
        fetchRecommendations();
    }, [movieId, currentUser]);

    return (
        <div className="movie-details">
            {/* Back to Home Button */}
            <Link to="/LogInHomePage" className="btn btn-lg btn-dark back-home-button">Back to Home</Link>

            {/* Movie Details Section */}
            {movie ? (
                <div className="movie-info-container">
                    <img
                        src={`http://localhost:5000/display/${movie.display}`}
                        alt={movie.name}
                        className="details-movie-poster"
                    />
                    <div className="movie-meta shaded-background">
                        <h1>{movie.name}</h1>
                        <p><strong>Genres:</strong> {categoryNames.join(", ")}</p>
                        <p><strong>Year:</strong> {movie.year}</p>
                        <p><strong>Description:</strong> {movie.description}</p>
                        <p><strong>Actors:</strong> {movie.actors.join(", ")}</p>

                        {/* Link to Watch Movie */}
                        <Link
                            to={`http://localhost:5000/videos/${movie.video}`}
                            className="watch-movie-link"
                        >
                            Watch Movie
                        </Link>
                    </div>
                </div>
            ) : (
                <p>Loading movie details...</p>
            )}

            {/* Recommendations Section */}
            <div className="recommendations">
                <h2>More Movies for You:</h2>
                {recommendations.length > 0 ? (
                    <div className="recommendations-grid">
                        {recommendations.map((recMovie) => (
                            <Link
                                to={`/movie/${recMovie._id}`} // Navigate to the selected movie's detail page
                                key={recMovie._id}
                                className="recommendation-link"
                            >
                                <div className="recommendation-card shaded-background">
                                    <img
                                        src={`http://localhost:5000/display/${recMovie.display}`}
                                        alt={recMovie.name}
                                        className="recommendation-poster"
                                    />
                                    <h3>{recMovie.name}</h3>
                                    <p>{recMovie.description}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <p>No recommendations available.</p>
                )}
            </div>
        </div>
    );
}

export default MovieDetails;
