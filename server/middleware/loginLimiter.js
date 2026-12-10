import rateLimit from "express-rate-limit";

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  statusCode: 429,
  message: { message: "Too many login attempts. Please try again after 15 minutes."},
  standardHeaders: true,
  legacyHeaders: false,
});

export default loginLimiter;
