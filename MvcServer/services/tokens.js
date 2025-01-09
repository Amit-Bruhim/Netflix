const User = require('../models/users');

// Function to validate username and password
const Validate_User = async (username, password) => {
    // Find user by username
    const user = await User.findOne({ username });
    if (!user) {
        throw new Error("User not found");
    }

    // Check if the password matches
    if (user.password !== password) {
        throw new Error("Invalid password");
    }

    // Return the user ID if valid
    return user._id;
};

module.exports = {
    Validate_User,
};
