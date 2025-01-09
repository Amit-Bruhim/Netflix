const User = require('../models/users');

// Register a new user
const Register_User = async ({ name, username, password, photo }) => {
    // Check if the username already exists
    const existing_user = await User.findOne({ username });
    if (existing_user) {
        throw new Error("Username already exists");
    }

    // Create the new user object
    const new_user = new User({
        name,
        username,
        password,
        photo: photo || "/users_photos/avatar1.png",
    });

    // Save the user and return the created object
    return await new_user.save();
};

// Fetch user by ID without the password
const Get_User_By_Id = async (id) => {
    try {
        // Exclude the password field
        const user = await User.findById(id).select('-password');
        if (!user) {
            throw new Error("User not found");
        }
        return user;
    } catch (error) {
        throw error; // Re-throw the error to the controller
    }
};

module.exports = {
    Register_User,
    Get_User_By_Id,
};