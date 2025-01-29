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
    const isAdmin = user.isAdmin
    const userID = user._id

    token = token_service.Create_Token({userID, isAdmin})
    return res.status(201).json({token, isAdmin, userID});


};

const Verify_User = async (req, res) => {
    const token = req.headers.authorization;
    if(!token){
        return res.status(400).json({message : "token required"}); // Bad Request
    }
    data = token_service.Verify_User(token)
    if(!data){
        return res.status(400).json({message : "invalid token"}); // Bad Request
    }
    return res.status(200).json( data );};


module.exports = {
    Create_Token,
    Verify_User,
};
