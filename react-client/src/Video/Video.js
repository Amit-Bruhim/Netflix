import React from "react";
import { useParams, Link } from "react-router-dom";

function Video() {
    const { movieName } = useParams(); // Extract movie name from the URL params
    const videoUrl = `/videos/${movieName}.mp4`; // Construct the video path

    return (
        <div style={{ position: "relative", width: "100%", height: "100vh" }}>
            {/* Back to Home Button */}
            <Link to="/LogInHomePage" className="btn btn-dark back-home-button">
                Back to Home
            </Link>
            <video
                width="800"
                controls
                autoPlay
                src={videoUrl}
                style={{
                    display: "block",
                    margin: "50px auto 0", // Center the video horizontally
                    border: "1px solid black",
                    borderRadius: "10px",
                }}
            >
                Your browser does not support the video tag.
            </video>
        </div>
    );
}

export default Video;
