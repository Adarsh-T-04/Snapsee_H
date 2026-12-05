// Sliding-window rate limiter with automatic stale-entry cleanup
interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const rateLimitMap = new Map<string, RateLimitRecord>();

function cleanupExpired(now: number) {
  if (rateLimitMap.size < 500) return;
  for (const [key, rec] of Array.from(rateLimitMap.entries())) {
    if (now > rec.resetAt) {
      rateLimitMap.delete(key);
    }
  }
}

export function checkRateLimit(
  key: string,
  limit: number = 5,
  windowMs: number = 60 * 1000
): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  const now = Date.now();
  cleanupExpired(now);

  const record = rateLimitMap.get(key);

  if (!record || now > record.resetAt) {
    rateLimitMap.set(key, {
      count: 1,
      resetAt: now + windowMs,
    });
    return {
      allowed: true,
      remaining: Math.max(0, limit - 1),
      retryAfterSeconds: Math.ceil(windowMs / 1000),
    };
  }

  const retryAfterSeconds = Math.max(1, Math.ceil((record.resetAt - now) / 1000));

  if (record.count >= limit) {
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  record.count += 1;
  rateLimitMap.set(key, record);
  return {
    allowed: true,
    remaining: Math.max(0, limit - record.count),
    retryAfterSeconds,
  };
}
