const jwt = require("jsonwebtoken")

// Check if running inside Docker, if not, load the enviormental params
if (process.env.NODE_ENV !== "docker") {
    require('custom-env').env(process.env.NODE_ENV, './config');
}

const Create_Token = (data) => {
    const token = jwt.sign(data, process.env.SECRET_KEY, { expiresIn: '5h' })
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

