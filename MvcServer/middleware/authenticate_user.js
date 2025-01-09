const User = require('../models/users'); // Import user model

const authenticate_user = async (req, res, next) => {
    const userId = req.header('User-ID');

    // Check if User-ID header exists
    if (!userId) {
        return res.sendStatus(401); // Unauthorized
    }

    // Validate the User-ID against the database
    try {
        const user = await User.findById(userId);
        if (!user) {
            return res.sendStatus(401); // Unauthorized
        }

        // Attach user to the request object
        req.user = user;
        next(); // Continue to the requested route
    } catch (error) {
        return res.sendStatus(401); // Unauthorized
    }
};

module.exports = authenticate_user;
