const jwt = require("jsonwebtoken");
const CustomError = require("../utils/customError");
const { promisify } = require("util");
const jwtVerify = promisify(jwt.verify);

module.exports = async (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if(!token) {
        throw new CustomError("Not Authenticated", 401);
    }

    const decoded = await jwtVerify(token, process.env.SECRET_KEY);
    req.user = decoded;

    next();
}