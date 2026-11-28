// In-memory fallback rate limiter for development or when Upstash is not configured
const inMemoryStore = new Map<string, { count: number; expiresAt: number }>();

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

export async function checkRateLimit(
  ip: string
): Promise<{ success: boolean; limit: number; remaining: number; reset: number }> {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  // Use Upstash if credentials are configured
  if (upstashUrl && upstashToken) {
    try {
      // Dynamic import to avoid build errors if dependency is optional
      const { Redis } = await import("@upstash/redis");
      const { Ratelimit } = await import("@upstash/ratelimit");

      const redis = new Redis({
        url: upstashUrl,
        token: upstashToken,
      });

      const ratelimit = new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(MAX_REQUESTS, "10 m"),
        analytics: true,
      });

      const result = await ratelimit.limit(`contact_${ip}`);
      return {
        success: result.success,
        limit: result.limit,
        remaining: result.remaining,
        reset: result.reset,
      };
    } catch (err) {
      console.warn("Upstash rate limiting failed, falling back to in-memory:", err);
    }
  }

  // In-memory fallback
  const now = Date.now();
  const entry = inMemoryStore.get(ip);

  if (!entry || now > entry.expiresAt) {
    inMemoryStore.set(ip, {
      count: 1,
      expiresAt: now + WINDOW_MS,
    });
    return {
      success: true,
      limit: MAX_REQUESTS,
      remaining: MAX_REQUESTS - 1,
      reset: now + WINDOW_MS,
    };
  }

  if (entry.count >= MAX_REQUESTS) {
    return {
      success: false,
      limit: MAX_REQUESTS,
      remaining: 0,
      reset: entry.expiresAt,
    };
  }

  entry.count += 1;
  return {
    success: true,
    limit: MAX_REQUESTS,
    remaining: MAX_REQUESTS - entry.count,
    reset: entry.expiresAt,
  };
}

