const jwt = require("jsonwebtoken")

// Check if running inside Docker, if not, load the enviormental params
if (process.env.NODE_ENV !== "docker") {
    require('custom-env').env(process.env.NODE_ENV, './config');
}

const authenticate_user = async (req, res, next) => {
    if (req.headers.authorization) {
        const token = req.headers.authorization.split(" ")[1];
        try {
            jwt.verify(token, process.env.SECRET_KEY);
            return next()
        } catch (err) {
            return res.status(403).send("Invalid Token");
        }
    }
    else
        return res.status(401).send('Token required');
};


const admin_required = async (req, res, next) => { 
    if (req.headers.authorization) {
        const token = req.headers.authorization.split(" ")[1];
        try {
            const user = jwt.verify(token, process.env.SECRET_KEY);
            if (!user.isAdmin){
                throw Error;
            }
            return next()
        } catch (err) {
            return res.status(403).send("Invalid Token");
        }
    }
    else
        return res.status(401).send('Token required');
};

module.exports = {authenticate_user, admin_required}
