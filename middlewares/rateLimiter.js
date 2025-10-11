const { rateLimit } = require("express-rate-limit");
const CustomError = require("../utils/customError");

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  limit: 200, 
  standardHeaders: "draft-8", 
  legacyHeaders: false, 
  ipv6Subnet: 56, 
  handler: (req, res, next, options) => {
    throw new CustomError("Too many requests, please try again later.", 429);
  },
});

module.exports = limiter;
