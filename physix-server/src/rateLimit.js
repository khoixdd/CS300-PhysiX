// Fixed-window request counter per client IP. The SAD specifies 20 requests
// per minute per IP for the AI proxy.
export class RateLimiter {
    constructor(maxRequests = 20, windowMs = 60000) {
        this.maxRequests = maxRequests;
        this.windowMs = windowMs;
        this.buckets = new Map();
    }

    allows(key, now = Date.now()) {
        const bucket = this.buckets.get(key);
        if (!bucket || now - bucket.start >= this.windowMs) {
            this.buckets.set(key, { start: now, count: 1 });
            return true;
        }
        if (bucket.count >= this.maxRequests) return false;
        bucket.count += 1;
        return true;
    }

    reset() {
        this.buckets.clear();
    }
}
