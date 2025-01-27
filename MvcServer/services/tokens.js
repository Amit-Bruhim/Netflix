const jwt = require("jsonwebtoken")

require('custom-env').env(process.env.NODE_ENV, './config');

const Create_Token = (data) => {
    const token = jwt.sign(data, process.env.SECRET_KEY, { expiresIn: '1h' })
    return token
}

const Verify_User = (Token) => {
    const token = Token.split(" ")[1];
    try {
        const data = jwt.verify(token, process.env.SECRET_KEY);
        return data
    } catch (err) {
        return null
    }

}

module.exports = {
    Create_Token,
    Verify_User,
};

