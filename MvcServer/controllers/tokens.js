const token_service = require('../services/tokens');

const Create_Token = async (req, res) => {
    const { username, password, ...extraFields } = req.body;

    // Validate presence of required fields
    if (!username || !password) {
        return res.sendStatus(400); // Bad Request
    }

    // Check if there are extra fields
    if (Object.keys(extraFields).length > 0) {
        return res.sendStatus(400); // Bad Request
    }

    try {
        const userId = await token_service.Validate_User(username, password);
        return res.status(200).json({ userId });
    } catch (error) {
        if (error.message === "User not found") {
            return res.sendStatus(404); // Not Found
        }
        if (error.message === "Invalid password") {
            return res.sendStatus(404); // Unauthorized
        }
        return res.sendStatus(400); // Bad Request for other errors
    }
};

module.exports = {
    Create_Token,
};
