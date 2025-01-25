import React, { useEffect, useState } from 'react';
import { useParams } from "react-router-dom";
import './Video.css';

function Video() {
    const { movieId } = useParams();
    const [videoUrl, setVideoUrl] = useState("");

    useEffect(() => {
        // Build the video URL
        setVideoUrl(`http://localhost:5000/videos/${movieId}`);
    }, [movieId]);

    return (
        <div className="video-page">
            <a href="/" className="back-home-button">Back to Home</a>
            <video controls autoPlay className="video-player">
                <source src={videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
            </video>
        </div>
    );
}

export default Video;
