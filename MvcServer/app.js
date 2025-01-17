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

// configure env
require('custom-env').env(process.env.NODE_ENV, './config');

// connect to server
mongoose.connect(process.env.CONNECTION_STRING)
.then(() => console.log("MongoDB successfully connected"))
.catch(err => console.error("MongoDB connection error:", err));

// initialize app
var app = express();

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ limit: '2mb', extended: true }));

app.use("/pictuers", express.static("./users_photos"));

app.use(cors());
// app.use(bodyParser.urlencoded({
//     extended: true
// }));


// define routes for commands
app.use('/api/categories', categories_routes);
app.use('/api/movies', movies_routes);
app.use('/api/users', users_routes);
app.use('/api/tokens', tokens_routes);
// start getting commands
app.listen(process.env.PORT);
