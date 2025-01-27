import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

function MoviesList({ moviesArr }) {

    const sliderRef = useRef(null);

    const MovieItem = ({ _id, name, display }) => (
        <div>
            <Link className="moviesByCtg" to={`/movie/${_id}`}>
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
            <button className="scroll-button left" onClick={scrollLeft}>
                ◀
            </button>
            <div className="movies-slider" ref={sliderRef}>
                {movieList}
            </div>
            <button className="scroll-button right" onClick={scrollRight}>
                ▶
            </button>
        </div>
    );
}

export default MoviesList;

