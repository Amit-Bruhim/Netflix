import React, { useState, useEffect } from 'react';

function RandomVideo() {

    // State to hold categories fetched from the API
    const [getMovie, setMovie] = useState([]);

    useEffect(() => {
        const fetchRandMovie = async () => {
            try {
                const token = localStorage.getItem("token")
                const response = await fetch('http://localhost:5000/api/movies/getRandMovie',
                    {
                        headers: { "Content-Type": "application/json", "Authorization": token }
                    });
                if (!response.ok) {
                    throw new Error('Failed to fetch movie');
                }
                const data = await response.json();
                // Assuming the API returns a JSON of a random promoted movie
                setMovie(data);
            } catch (error) {
                console.error('Error fetching movie:', error);
            }
        };

        fetchRandMovie();
    }, []); // Empty dependency array ensures this runs only once


    return (
        <>
            {/* use conditional in order for it to wait for the value to render and not do it before the setter works */}
            {getMovie.video ? (
                <video width="100%" height="325" loop muted autoPlay controls preload="auto">
                    {/* <source src="/videos/Green Book.mp4" type="video/mp4"></source> */}
                    <source src={`http://localhost:5000/videos/${getMovie.video}`} type="video/mp4"></source>
                </video>
            ) : (<></>)}
        </>
    );

}

export default RandomVideo