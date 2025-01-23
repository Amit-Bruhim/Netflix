const jwt = require("jsonwebtoken")

require('custom-env').env(process.env.NODE_ENV, './config');

const Create_Token = (username) => {
    const token = jwt.sign({ username: username }, process.env.SECRET_KEY)
    return token
}

const Verify_User = (Token) => {
    const token = Token.split(" ")[1];
    try {
        const user = jwt.verify(token, process.env.SECRET_KEY);
        return user.username
    } catch (err) {
        return null
    }

}

module.exports = {
    Create_Token,
    Verify_User,
};

