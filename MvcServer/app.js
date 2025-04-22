// get external libraries
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');

// point to the relavent route
const categories_routes = require('./routes/categories');
const movies_routes = require('./routes/movies');
const tokens_routes = require('./routes/tokens');
const users_routes = require('./routes/users');

// configure env, check if we are running on docker or localy
const fs = require('fs');
const path = require('path');
// Relative path to the file, check if file exists
const filePath = path.join(__dirname, './config', '.env.local');
if (fs.existsSync(filePath)) {
  require('custom-env').env(process.env.NODE_ENV, './config');
}

// connect to server
mongoose.connect(process.env.CONNECTION_STRING)
  .then(() => console.log("MongoDB successfully connected"))
  .catch(err => console.error("MongoDB connection error:", err));

// initialize app
var app = express();

//exposing the public files
app.use("/public", express.static("./public"));


app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ limit: '100mb', extended: true }));
app.use("/pictures", express.static("./users_photos"));
app.use(
  "/display",
  (req, res, next) => {
    // console.log(req.originalUrl);
    next();
  },
  express.static("./movies_display")
);
// app.use("/display", express.static("./movies_display"));
app.use("/videos", express.static("./movie_files"));
app.use(cors());

// define routes for commands
app.use('/api/categories', categories_routes);
app.use('/api/movies', movies_routes);
app.use('/api/users', users_routes);
app.use('/api/tokens', tokens_routes);

app.use("/", express.static("./build"));
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname + "/build/index.html"));
});

// start getting commands
app.listen(process.env.PORT)
