import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

function MoviesList({ moviesArr }) {

    const sliderRef = useRef(null);
    const [iframeSrc, setIframeSrc] = useState(null); // State for the iframe source

    // Function to handle movie click
    const handleMovieClick = (event, _id) => {
        event.preventDefault(); // Prevent navigation
        setIframeSrc(`/movie/${_id}`); // Set the iframe source
    };

    const MovieItem = ({ _id, name, display }) => (

        <div>
            <Link className="moviesByCtg" to={`/movie/${_id}`} onClick={(e) => handleMovieClick(e, _id)} >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <img
                        src={`http://localhost:5000/display/${display}`}
                        alt={name}
                        style={{ width: '200px', height: '140px', objectFit: 'fill', marginRight: '10px' }}
                    />
                </div>
            </Link>
        </div>
    );

    const scrollLeft = () => {
        sliderRef.current.scrollBy({ left: -500, behavior: 'smooth' });
    };

    const scrollRight = () => {
        sliderRef.current.scrollBy({ left: 500, behavior: 'smooth' });
    };

    const movieList = moviesArr.map((movie) => <MovieItem {...movie} key={movie._id} />);

    return (
        <div className="category-container">

            {/* Scroll Buttons */}
            <button className="scroll-button left" onClick={scrollLeft}>
                ◀
            </button>
            <div className="movies-slider" ref={sliderRef}>
                {movieList}
            </div>
            <button className="scroll-button right" onClick={scrollRight}>
                ▶
            </button>

            {/* Conditionally render the iframe */}
            {iframeSrc && (
                <div
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        backgroundColor: 'rgba(0, 0, 0, 0.9)', // Dimmed background
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 1000,
                    }}
                >
                    {/* Iframe Container with Close Button */}
                    <div style={{position: 'relative', width: '80%', height: '80%',}} >
                        
                        {/* Close Button */}
                        <button
                            onClick={() => setIframeSrc(null)}
                            style={{
                                position: 'absolute',
                                top: '10px',
                                right: '30px',
                                backgroundColor: 'rgba(0, 0, 0, 0.6)', // Semi-transparent black
                                border: 'none',
                                color: 'white',
                                fontSize: '24px',
                                cursor: 'pointer',
                                zIndex: 1001,
                                width: '40px',
                                height: '40px',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                borderRadius: '50%', // Makes it circular
                            }}
                        >
                            ✕
                        </button>

                        {/* Iframe */}
                        <iframe
                            src={iframeSrc}
                            // allow="fullscreen" 
                            // allowFullScreen
                            // sandbox="allow-same-origin allow-scripts allow-presentation allow-popups allow-fullscreen"
                            style={{
                                width: '100%',
                                height: '100%',
                                // border: '1px solid #ccc',
                                borderRadius: '10px', // Optional: rounded corners
                            }}
                            title="Movie Display"
                        />
                    </div>
                </div>
            )}


        </div>
    );
}

export default MoviesList;

