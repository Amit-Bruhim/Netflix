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
                let response = await fetch(`http://127.0.0.1:5000/api/movies/${movieId}/recommend`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "user": currentUser,
                        "Authorization": token
                    }
                });

                if (response.ok) {
                    const recommendationData = await response.json();
                    setRecommendations(recommendationData); // Set recommendations state
                } else {
                    console.error("Failed to fetch recommendations");
                }
            } catch (error) {
                console.error("Error fetching recommendations:", error);
            }
        };

        fetchMovieDetails();
        fetchRecommendations();
    }, [movieId, currentUser]);

    const handleWatchMovie = async () => {
        try {
            const response = await fetch(`http://127.0.0.1:5000/api/movies/${movieId}/recommend`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "user": currentUser,
                    "Authorization": token
                }
            });
            if (!response.ok) {
                console.error("Failed to send recommendation request");
            }
        } catch (error) {
            console.error("Error sending recommendation request:", error);
        }
    };

    // add handling of close button
    const handleClose = () => {
        if (window.self !== window.top) {  // If inside an iframe
            window.parent.postMessage("closeIframe", "*");  // Send message to parent
        } else {
            window.location.href = "/LogInHomePage";  // Redirect if NOT in an iframe
        }
    };

    return (
        <div className="movie-details">
            {/* Back to Home Button */}
            <button
                onClick={handleClose}
                style={{
                    position: 'absolute',
                    top: '10px',
                    right: '30px',
                    backgroundColor: 'rgba(0, 0, 0, 0.6)',
                    border: 'none',
                    color: 'white',
                    fontSize: '24px',
                    cursor: 'pointer',
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: '50%',
                }}
            >
                ✕
            </button>

            {/* Movie Details Section */}
            {movie ? (
                <div className="movie-info-container">
                    <img
                        src={`http://localhost:5000/display/${movie.display}`}
                        alt={movie.name}
                        className="details-movie-poster"
                    />
                    <div className="movie-meta shaded-background">
                        <h2>{movie.name}</h2>
                        <p className="movie-details-p"><strong>Genres:</strong> {categoryNames.join(", ")}</p>
                        <p className="movie-details-p"><strong>Year:</strong> {movie.year}</p>
                        <p className="movie-details-p"><strong>Description:</strong> {movie.description}</p>
                        <p className="movie-details-p"><strong>Actors:</strong> {movie.actors.join(", ")}</p>

                        {/* Link to Watch Movie */}
                        <Link
                            to={`/video/${movie._id}`}
                            state={{ videoPath: movie.video }} // Pass videoPath in state
                            className="btn btn-light"
                            onClick={handleWatchMovie} // Call the function on click
                        >
                            Watch Movie ▶
                        </Link>
                    </div>
                </div>
            ) : (
                <p>Loading movie details...</p>
            )}


            {/* Recommendations Section */}
            <br /><br /><h2>More Movies for You:</h2>
            <div className="recommendations">

                {Array.isArray(recommendations) && recommendations.length > 0 ? (
                    <div className="recommendations-grid">
                        {recommendations.map((recMovie) => (
                            <Link
                                to={`/movie/${recMovie._id}`} // Navigate to the selected movie's detail page
                                key={recMovie._id}
                                className="recommendation-link"
                            >
                                <div className="recommendation-card shaded-background">
                                    <img
                                        src={`http://localhost:5000/display/${recMovie.display}`} // Display image
                                        alt={recMovie.name || "Recommended Movie"} // Handle missing name
                                        className="recommendation-poster"
                                    />
                                    <h3>{recMovie.name || "Untitled"}</h3>
                                    <p>{recMovie.description || "No description available."}</p>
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
