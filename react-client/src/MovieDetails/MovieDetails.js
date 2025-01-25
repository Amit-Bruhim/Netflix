import React, { useEffect, useState } from 'react';
import './MovieDetails.css';
import { useParams } from "react-router-dom";

function MovieDetails({ currentUser }) {
    // State for movie details
    const [movie, setMovie] = useState(null);
    // State for recommended movies
    const [recommendations, setRecommendations] = useState([]);
    const { movieId } = useParams();
    const token = localStorage.getItem("token");

    // Fetch movie details and recommendations
    useEffect(() => {
        // Fetch movie details
        const fetchMovieDetails = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/movies/${movieId}`, 
                    { headers: { "Content-Type": "application/json", "Authorization": token } }
                );
                if (!response.ok) {
                    console.log('Failed to fetch movie details');
                }
                const movieData = await response.json();
                setMovie(movieData);
            } catch (error) {
                console.log('Error fetching movie details:', error);
            }
        };

        // Fetch recommended movies
        const fetchRecommendations = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/movies/${movieId}/recommend`, {
                    headers: {
                        'user': currentUser._id || "678d0ab7a5cf16d85dae6c99", "Authorization": token 
                    },
                });
                if (!response.ok) {
                    console.log('Failed to fetch recommendations');
                }
                const recommendationData = await response.json();
                setRecommendations(recommendationData);
            } catch (error) {
                console.error('Error fetching recommendations:', error);
            }
        };

        fetchMovieDetails();
        fetchRecommendations();
    }, [currentUser]);

    return (
        <div className="movie-details">
            {/* back to Home Button */}
            <a href="/LogInHomePage" className="back-home-button">Back to Home</a>

            {/* movie details Section */}
            {movie ? (
                <div className="movie-info-container">
                    <img
                        src={
                            movie.display 
                                ? (movie.display.startsWith("data:image/") 
                                    ? movie.display 
                                    : `http://localhost:5000/public/${movie.display}`)
                                : "http://localhost:5000/public/default-image.jpg" // Fallback image
                        }
                        alt={movie.name}
                        className="movie-poster"
                    />
                    <div className="movie-meta shaded-background">
                        <h1>{movie.name}</h1>
                        <p><strong>Genre:</strong> {movie.category}</p>
                        <p><strong>Year:</strong> {movie.year}</p>
                        <p><strong>Description:</strong> {movie.description}</p>
                        <p><strong>Actors:</strong> {movie.actors}</p>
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
                            <div className="recommendation-card shaded-background" key={recMovie._id}>
                                <img
                                    src={"http://localhost:5000/public/" + recMovie.display}
                                    alt={recMovie.title}
                                    className="recommendation-poster"
                                />
                                <h3>{recMovie.title}</h3>
                                <p>{recMovie.description}</p>
                            </div>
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
