// get the mongoose library
const mongoose = require('mongoose');

// define the schema for category
const Schema = mongoose.Schema;
const Category = new Schema(
{
    // the name of the category
    name: { type: String, required: true, unique: true },
    // list of the movies which are belong to the category
    movies: { type: [mongoose.Schema.Types.ObjectId],ref: "Movie", default: [] },
    // is the category promoted or not
    promoted: { type: Boolean, default: false }
});

// export the schema
module.exports = mongoose.model('Category', Category);