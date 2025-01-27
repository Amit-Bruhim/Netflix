const mongoose = require('mongoose');
const AutoIncrement = require('mongoose-sequence')(mongoose);

const Schema = mongoose.Schema;
const Movie = new Schema({
    name: { type: String, required: true, unique: true },
    year: { type: Number, default:0 },
    minutes: { type: Number, default:0 },
    categories: { type: [mongoose.Schema.Types.ObjectId], ref: 'Category', default: [] },
    actors: { type: [String], default: [] },
    display: {type: String, default: "photos/h.jpg" },
    video: { type: String, default: "" },
    description: { type: String, default: "" },
    cpp_id: { type: Number, unique: true }, // Auto-incremented field
});

// Attach the AutoIncrement plugin to generate unique `cpp_id` values for movies
Movie.plugin(AutoIncrement, { id: 'movie_cpp_id_counter', inc_field: 'cpp_id' });

module.exports = mongoose.model('Movie', Movie);
