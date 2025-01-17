const user_service = require('../services/users');
const mongoose = require('mongoose');

const Create_User = async (req, res) => {
    const { name, username, password } = req.body;

     console.log(req.body)
    // Check if required fields are present
    if (!name || !username || !password) {
        return res.sendStatus(400); // Bad Request
    }

    try {
        // Attempt to register the user
        const new_user = await user_service.Register_User({ name, username, password });
        return res.status(201).json(new_user); // Created
    } catch (error) {
        // Handle known errors
        if (error.message === "Username already exists") {
            return res.sendStatus(404); // Not Found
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


module.exports = {
    Create_User,
    Get_User,
};
