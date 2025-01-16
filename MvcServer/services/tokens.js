const jwt = require("jsonwebtoken")

require('custom-env').env(process.env.NODE_ENV,'./config');

const Create_Token = (username) => {
    const token = jwt.sign({username:username}, process.env.SECRET_KEY)
    return token

}

module.exports = {
    Create_Token
};
