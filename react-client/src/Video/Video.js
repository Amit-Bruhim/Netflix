import React from "react";
import { Link, useLocation } from "react-router-dom";
import IframeCloseButton from '../LogInHomePage/IframeCloseButton.js'

function Video({ videoPath }) {

    const location = useLocation();
    const videoUrl = `/videos/${location.state?.videoPath}`; // Construct the video path

    return (
        <div ClassName='VideoPlayer'
            style={
                {
                    position: "relative",
                    width: "100%",
                    height: "100vh",
                    display: "flex",  // Use flexbox to center content
                    justifyContent: "center",  // Center horizontally
                    alignItems: "center",      // Center vertically
                    backgroundColor: '#000000'
                }}>
            {/* Back to Home Button */}
            <IframeCloseButton />

            {/* Video */}
            <video
                width="80%"
                height="100%"
                controls
                autoPlay
                src={videoUrl}
                style={{
                    display: "block",
                    margin: "0px auto 0", // Center the video horizontally
                    // border: "1px solid black",
                    // borderRadius: "10px",
                }}
            >
                Your browser does not support the video tag.
            </video>
        </div>
    );
}

export default Video;
