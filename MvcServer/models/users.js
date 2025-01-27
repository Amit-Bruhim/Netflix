const mongoose = require('mongoose');
const AutoIncrement = require('mongoose-sequence')(mongoose);

const Schema = mongoose.Schema;

// Check if the model already exists to prevent overwrite
const existingModel = mongoose.models.User;

if (!existingModel) {
    const UserSchema = new Schema({
        name: { type: String, required: true },
        username: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        photo: { type: String, default: "/users_photos/avatar1.png" , required: true },
        movies: { type: [mongoose.Schema.Types.ObjectId], ref: "Movie", default: [] },
        recomended: {type: Boolean, default: false},
        cppId: { type: Number, unique: true },
        isAdmin: {type: Boolean, default: false}

    });

    // Use a unique counter ID for this model to avoid conflicts
    UserSchema.plugin(AutoIncrement, { id: 'user_cpp_id_counter', inc_field: 'cppId' });

    // Define the model
    mongoose.model('User', UserSchema);
}

// Export the model
module.exports = mongoose.model('User');
