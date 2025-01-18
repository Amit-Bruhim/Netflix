const token_service = require('../services/tokens');
const User = require('../models/users');

const Create_Token = async (req, res) => {
    const { username, password, ...extraFields } = req.body;

     // Check if required fields are present
     if ( !username || username.trim() === "") {
        return res.status(400).json({message : "username required"}); // Bad Request
    }

    if ( !password || password.trim() === "") {
        return res.status(400).json({message : "password required"}); // Bad Request
    }
    
    // Find user by username
    const user = await User.findOne({ username });
    if (!user) {
        return res.status(400).json({message : "user is not exist"}); // Bad Request
    }

    // Check if the password matches
    if (user.password !== password) {
        return res.status(400).json({message : "incorrect password"}); // Bad Request
    }
    
    token = token_service.Create_Token(username)
    return res.status(201).json(token);


};

module.exports = {
    Create_Token,
};
