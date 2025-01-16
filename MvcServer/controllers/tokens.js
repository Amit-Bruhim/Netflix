const token_service = require('../services/tokens');
const User = require('../models/users');

const Create_Token = async (req, res) => {
    const { username, password, ...extraFields } = req.body;

    // Validate presence of required fields
    if (!username || !password) {
        return res.sendStatus(400); // Bad Request
    }
    
    // Find user by username
    const user = await User.findOne({ username });
    if (!user) {
        return res.sendStatus(400); // Bad Request
    }

    // Check if the password matches
    if (user.password !== password) {
        return res.sendStatus(400); // Bad Request
    }
    
    token = token_service.Create_Token(username)
    return res.status(201).json(token);


};

module.exports = {
    Create_Token,
};
