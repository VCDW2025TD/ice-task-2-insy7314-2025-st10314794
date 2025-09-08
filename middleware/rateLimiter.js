const { default: rateLimit, ipKeyGenerator } = require("express-rate-limit");
const { skipMiddlewareFunction } = require("mongoose");

//Site: https://www.npmjs.com/package/express-rate-limit

const limiter = rateLimit({
    windowsMs: 60 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {message: "Too many attempts from this IP."},
    skipSuccessfulRequests: true,
    keyGenerator: (req) => ipKeyGenerator(req.ip),
});

const emailLimiter = rateLimit({
    windowsMs: 60 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {message: "You have tried to login from this email too many times."},
    skipSuccessfulRequests: true,
    keyGenerator: (req) => ipKeyGenerator(req.body.email),
});

const loginLimiter = rateLimit({
    windowsMs: 15 * 60 * 1000 , //-> 15 minutes
    limit: 5, // -> 5 requessts per window -> each IP (per 15 mins)
    standardHeaders: 'draft-8', // 
    message: { message: "Too many login attempts. Try again later." },
    legacyHeaders: false, //Disavble x-ratelimit headers
    skipSuccessfulRequests: true,  // dont count successful responses
    keyGenerator: (req, res) => ipKeyGenerator(req.ip),
    // ipv6Subnet: 56, //??
});

const registerLimiter = rateLimit({
    windowsMs: 10* 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    message: {message: "Too many registrations."},
    keyGenerator: (req,res) => ipKeyGenerator(req.ip),
    // ipv6Subnet: 56
    
});


module.exports = {loginLimiter, registerLimiter, limiter, emailLimiter};