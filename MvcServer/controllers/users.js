const user_service = require('../services/users');
const mongoose = require('mongoose');

const Create_User = async (req, res) => {

    const { name, username, password, confirmPassword, photo } = req.body;
    console.log(req.body);
    // Check if required fields are present
    if (!name || name.trim() === "") {
        return res.status(400).json({message : "display Name required"}); // Bad Request
    }
    if ( !username || username.trim() === "") {
        return res.status(400).json({message : "username required"}); // Bad Request
    }
    if ( !password || password.trim() === "") {
        return res.status(400).json({message : "password required"}); // Bad Request
    }
    if ( !confirmPassword || confirmPassword.trim() === "") {
        return res.status(400).json({message : "confirm Password required"}); // Bad Request
    }
    if (confirmPassword !== password) {
        return res.status(400).json({message : "confirm Password wrong"}); // Bad Request
    }

    const nameRegex = /^[a-z\s]+$/;
    if(!nameRegex.test(name)){
        return res.status(400).json({message: "unvaild name (name must contain only lowercase letters)"}); // Bad Request
    }
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\W)(?=.*\d).{8,}$/;
    if(!passwordRegex.test(password)){
        return res.status(400).json({message: "unvaild password (password must at least 8 chars, and at least one letter, special signd and a number)"}); // Bad Request
    }
    try {
        // Attempt to register the user
        const new_user = await user_service.Register_User({ name, username, password, photo });
        return res.status(201).json(new_user); // Created
    } catch (error) {
        // Handle known errors
        if (error.message === "Username already exists") {
            return res.status(400).json({message: "Username already exists"}); // Bad Request
        }

        // Log the error for debugging purposes
        console.error("Error during user registration:", error);

        // Return a generic 400 Bad Request for other errors
        return res.sendStatus(400);
    }
};

// Get user details by ID
const Get_User = async (req, res) => {
    const user_id = req.params.id;

    // Validate if the provided id is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(user_id)) {
        return res.sendStatus(400); // Bad Request
    }

    try {
        // Fetch the user without the password field
        const user = await user_service.Get_User_By_Id(user_id);
        return res.status(200).json(user); // Return the user details
    } catch (error) {
        // If the user is not found, return 404
        return res.sendStatus(404);
    }
};


// Get user details by Username
const Get_User_By_Username = async (req, res) => {
    const username = req.params.username;

    try {
        // Fetch the user without the password field
        const user = await user_service.Get_User_By_UserName(username);
        return res.status(200).json(user); // Return the user details
    } catch (error) {
        // If the user is not found, return 404
        return res.sendStatus(404);
    }
};


module.exports = {
    Create_User,
    Get_User,
    Get_User_By_Username
};
