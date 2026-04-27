import rateLimit from "express-rate-limit";

/**
 * Rate limiter for authentication routes.
 * Limits login/signup attempts to prevent brute-force attacks.
 */
export const authRateLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 5, // 5 attempts per minute
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many attempts. Please try again in a minute." },
});

/**
 * Rate limiter for file upload routes.
 * Prevents abuse of storage resources.
 */
export const uploadRateLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 10, // 10 uploads per minute
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many uploads. Please try again in a minute." },
});

/**
 * General API rate limiter.
 * Prevents excessive API calls from any single IP.
 */
export const generalRateLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 100, // 100 requests per minute
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many requests. Please slow down." },
});
