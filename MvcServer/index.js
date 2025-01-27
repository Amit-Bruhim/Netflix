// const express = require('express');
// const path = require('path');
// app.use("/movies_display", express.static(path.join(__dirname, "movies_display")));
// const fs = require('fs');
// const app = express();
// const PORT = 5000;

// // Directory containing video files
// const videoDirectory = path.join(__dirname, 'movie_files');

// // Route to stream video files by movie name
// app.get('/video/:movieName', (req, res) => {
//     const { movieName } = req.params; // Extract movie name from the request
//     const videoPath = path.join(videoDirectory, `${movieName}.mp4`); // Generate full file path
// console.log("Serving static files from:", path.join(__dirname, "movies_display"));
//     // Check if the file exists
//     if (!fs.existsSync(videoPath)) {
//         return res.status(404).send('Video not found');
//     }

//     // Get file stats
//     const stat = fs.statSync(videoPath);
//     const fileSize = stat.size;
//     const range = req.headers.range;

//     if (range) {
//         // Handle partial content (streaming with range)
//         const parts = range.replace(/bytes=/, '').split('-');
//         const start = parseInt(parts[0], 10);
//         const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

//         if (start >= fileSize || end >= fileSize) {
//             return res.status(416).send('Requested range not satisfiable');
//         }

//         const chunkSize = end - start + 1;
//         const file = fs.createReadStream(videoPath, { start, end });
//         const head = {
//             'Content-Range': `bytes ${start}-${end}/${fileSize}`,
//             'Accept-Ranges': 'bytes',
//             'Content-Length': chunkSize,
//             'Content-Type': 'video/mp4',
//         };

//         res.writeHead(206, head);
//         file.pipe(res);
//     } else {
//         // Serve the entire file
//         const head = {
//             'Content-Length': fileSize,
//             'Content-Type': 'video/mp4',
//         };

//         res.writeHead(200, head);
//         fs.createReadStream(videoPath).pipe(res);
//     }
// });

// // Start the server
// app.listen(PORT, () => {
//     console.log(`Server running on http://localhost:${PORT}`);
// });
