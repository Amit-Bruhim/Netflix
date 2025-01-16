const jwt = require("jsonwebtoken")
require('custom-env').env(process.env.NODE_ENV, './config');


const authenticate_user = async (req, res, next) => {
    if (req.headers.authorization) {
        const token = req.headers.authorization.split(" ")[1];
        try {
            jwt.verify(token, process.env.SECRET_KEY);
            return next()
        } catch (err) {
            return res.status(401).send("Invalid Token");
        }
    }
    else
        return res.status(403).send('Token required');
};

module.exports = authenticate_user;
