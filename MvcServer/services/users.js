const User = require('../models/users');
const { write64File } = require('../util/util')

// Register a new user
const Register_User = async ({ name, username, password, photo }) => {
    // Check if the username already exists
    const existing_user = await User.findOne({ username });
    if (existing_user) {
        throw new Error("Username already exists");
    }
    
    // add the photo the data
    var path
    if (photo) {
        path = write64File("users_photos", username, photo, "png")
    }

    // Create the new user object
    const new_user = new User({
        name,
        username,
        password,
        photo: path || "avatar1.png",
        isAdmin: username === "Admin",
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


// Fetch user by username without the password
const Get_User_By_UserName = async (username) => {
    try {
        // Exclude the password field
        const user = await User.findOne({"username": username}).select('-password');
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
    Get_User_By_UserName
};