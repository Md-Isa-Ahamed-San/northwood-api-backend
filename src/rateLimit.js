/**
 * Simple in-memory fixed-window IP rate limiter middleware.
 * Protects API endpoints from request spamming by the same client IP.
 */
export function createRateLimiter({
  windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS ?? 60_000),
  max = Number(process.env.RATE_LIMIT_MAX ?? 30),
} = {}) {
  const hits = new Map();

  // Periodically remove expired entries to prevent unbounded memory growth.
  const cleanup = setInterval(() => {
    const now = Date.now();
    for (const [ip, entry] of hits.entries()) {
      if (now >= entry.resetAt) hits.delete(ip);
    }
  }, windowMs);
  cleanup.unref?.();

  return function rateLimitMiddleware(req, res, next) {
    const now = Date.now();
    const ip = req.ip || req.socket?.remoteAddress || "unknown";
    let entry = hits.get(ip);

    if (!entry || now >= entry.resetAt) {
      entry = { count: 0, resetAt: now + windowMs };
      hits.set(ip, entry);
    }

    entry.count += 1;
    const remaining = Math.max(0, max - entry.count);
    const retryAfterSeconds = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));

    res.setHeader("X-RateLimit-Limit", String(max));
    res.setHeader("X-RateLimit-Remaining", String(remaining));
    res.setHeader("X-RateLimit-Reset", String(Math.ceil(entry.resetAt / 1000)));

    if (entry.count > max) {
      res.setHeader("Retry-After", String(retryAfterSeconds));
      return res.status(429).json({
        error: "Too many requests from this IP, please try again later.",
        retryAfterSeconds,
      });
    }

    return next();
  };
}
