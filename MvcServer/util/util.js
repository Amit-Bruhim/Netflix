const fs = require("fs");
const path = require("path");
const Movie = require("../models/movies");

// function that add a photo to the local data
const write64File= (file_path ,fileName, data, suffix)=> {
  try {
    // get the photo
    let [header, base64File] = data.split(/;base64,/);
    // write the photo to the local data
    fs.writeFileSync(`./${file_path}/${fileName}.${suffix}`, base64File, {encoding: "base64",});
    // return the path
    return fileName + "." + suffix;
  } catch (err) {
    return null;
  }
}
// Function to delete the movie image
const deleteMovieImage = async (movieId) => {
  try {
      // Find the movie in the database
      const movie = await Movie.findById(movieId);
      if (!movie || !movie.display) return; // If no image is recorded, nothing to delete

      // Construct the file path for the image
      const imagePath = path.join(__dirname, "movies_display", movie.display);
      
      // Check if the file exists and delete it
      if (fs.existsSync(imagePath)) {
          fs.unlinkSync(imagePath);
          console.log(`Deleted image: ${imagePath}`);
      }

      // Remove the image reference from the database
      movie.display = null;
      await movie.save();
  } catch (error) {
      console.error("Error deleting movie image:", error);
  }
};

// Function to delete the movie video file
const deleteMovieVideo = async (movieId) => {
  try {
      // Find the movie in the database
      const movie = await Movie.findById(movieId);
      if (!movie || !movie.video) return; // If no video is recorded, nothing to delete

      // Construct the file path for the video
      const videoPath = path.join(__dirname, "movie_files", movie.video);

      // Check if the file exists and delete it
      if (fs.existsSync(videoPath)) {
          fs.unlinkSync(videoPath);
          console.log(`Deleted video: ${videoPath}`);
      }

      // Remove the video reference from the database
      movie.video = null;
      await movie.save();
  } catch (error) {
      console.error("Error deleting movie video:", error);
  }
};

module.exports = {
  write64File,
  deleteMovieImage,
  deleteMovieVideo
}

