// In-memory fallback rate limiter for development or when Upstash is not configured
const inMemoryStore = new Map<string, { count: number; expiresAt: number }>();

const DEFAULT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const DEFAULT_MAX_REQUESTS = 5;

export interface RateLimitOptions {
  prefix?: string;
  maxRequests?: number;
  windowMs?: number;
}

export async function checkRateLimit(
  ip: string,
  options: RateLimitOptions = {}
): Promise<{ success: boolean; limit: number; remaining: number; reset: number }> {
  const prefix = options.prefix ?? "contact";
  const maxRequests = options.maxRequests ?? DEFAULT_MAX_REQUESTS;
  const windowMs = options.windowMs ?? DEFAULT_WINDOW_MS;
  const key = `${prefix}_${ip}`;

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

      const windowSeconds = Math.max(1, Math.round(windowMs / 1000));
      const ratelimit = new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(maxRequests, `${windowSeconds} s`),
        analytics: true,
      });

      const result = await ratelimit.limit(key);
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
  const entry = inMemoryStore.get(key);

  if (!entry || now > entry.expiresAt) {
    inMemoryStore.set(key, {
      count: 1,
      expiresAt: now + windowMs,
    });
    return {
      success: true,
      limit: maxRequests,
      remaining: maxRequests - 1,
      reset: now + windowMs,
    };
  }

  if (entry.count >= maxRequests) {
    return {
      success: false,
      limit: maxRequests,
      remaining: 0,
      reset: entry.expiresAt,
    };
  }

  entry.count += 1;
  return {
    success: true,
    limit: maxRequests,
    remaining: maxRequests - entry.count,
    reset: entry.expiresAt,
  };
}

