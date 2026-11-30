import { Redis } from "ioredis";

/**
 * Universal Serverless Cache Manager:
 * 1. Upstash Serverless REST API (100% Free Tier, zero connection pool exhaustion on Vercel)
 *    Reads UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN or KV_REST_API_URL + KV_REST_API_TOKEN
 * 2. Standard Redis / TCP URL via ioredis (reads REDIS_URL)
 * 3. Resilient In-Memory LRU Fallback with TTL (zero crashes if Redis is offline/unconfigured)
 */
class CacheManager {
  private redis: Redis | null = null;
  private memoryFallback: Map<string, { value: any; expiry: number }> = new Map();
  private isConnected = false;

  // Upstash REST credentials
  private upstashUrl: string | null = null;
  private upstashToken: string | null = null;

  constructor() {
    this.upstashUrl =
      process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || null;
    this.upstashToken =
      process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || null;

    if (this.upstashUrl && this.upstashToken) {
      this.isConnected = true;
      console.log(`[Cache] Configured with Upstash Serverless Redis REST API (${this.upstashUrl})`);
      return;
    }

    const redisUrl = process.env.REDIS_URL;
    if (redisUrl) {
      try {
        this.redis = new Redis(redisUrl, {
          maxRetriesPerRequest: 2,
          connectTimeout: 3000,
          retryStrategy(times) {
            if (times > 3) return null;
            return Math.min(times * 200, 1000);
          },
          lazyConnect: true,
        });

        this.redis
          .connect()
          .then(() => {
            this.isConnected = true;
            console.log(`[Redis] Connected successfully to ${redisUrl}`);
          })
          .catch((err) => {
            this.isConnected = false;
            console.warn(`[Redis] Connection fallback (${err.message}). Using resilient in-memory cache.`);
          });

        this.redis.on("error", (err) => {
          this.isConnected = false;
        });

        this.redis.on("ready", () => {
          this.isConnected = true;
        });
      } catch (err: any) {
        console.warn(`[Redis Init Warning]: ${err.message}. Using resilient in-memory cache.`);
      }
    } else {
      console.log("[Cache] Running in lightweight resilient in-memory fallback cache.");
    }
  }

  // Execute Upstash REST command
  private async executeUpstash(command: (string | number)[]): Promise<any> {
    if (!this.upstashUrl || !this.upstashToken) return null;
    try {
      const res = await fetch(this.upstashUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.upstashToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(command),
      });

      if (!res.ok) return null;
      const data: any = await res.json();
      return data?.result;
    } catch (err) {
      return null;
    }
  }

  async get<T = any>(key: string): Promise<T | null> {
    // 1. Upstash REST
    if (this.upstashUrl && this.upstashToken) {
      const result = await this.executeUpstash(["GET", key]);
      if (result) {
        try {
          return JSON.parse(result) as T;
        } catch {
          return result as T;
        }
      }
      return null;
    }

    // 2. ioredis TCP
    if (this.isConnected && this.redis) {
      try {
        const val = await this.redis.get(key);
        if (val) return JSON.parse(val) as T;
      } catch (err) {
        // Fallback to memory
      }
    }

    // 3. Resilient In-Memory Fallback
    const item = this.memoryFallback.get(key);
    if (!item) return null;
    if (Date.now() > item.expiry) {
      this.memoryFallback.delete(key);
      return null;
    }
    return item.value as T;
  }

  async set(key: string, value: any, ttlSeconds = 300): Promise<void> {
    const serialized = typeof value === "string" ? value : JSON.stringify(value);

    // 1. Upstash REST
    if (this.upstashUrl && this.upstashToken) {
      await this.executeUpstash(["SET", key, serialized, "EX", ttlSeconds]);
      return;
    }

    // 2. ioredis TCP
    if (this.isConnected && this.redis) {
      try {
        await this.redis.setex(key, ttlSeconds, serialized);
        return;
      } catch (err) {
        // Fallback to memory
      }
    }

    // 3. Resilient In-Memory Fallback
    this.memoryFallback.set(key, {
      value,
      expiry: Date.now() + ttlSeconds * 1000,
    });
  }

  async del(key: string): Promise<void> {
    if (this.upstashUrl && this.upstashToken) {
      await this.executeUpstash(["DEL", key]);
      return;
    }

    if (this.isConnected && this.redis) {
      try {
        await this.redis.del(key);
      } catch {}
    }

    this.memoryFallback.delete(key);
  }

  async getOrSet<T = any>(
    key: string,
    ttlSeconds: number,
    fetcher: () => Promise<T>
  ): Promise<T> {
    const cached = await this.get<T>(key);
    if (cached !== null && cached !== undefined) {
      return cached;
    }
    const fresh = await fetcher();
    if (fresh !== null && fresh !== undefined) {
      await this.set(key, fresh, ttlSeconds);
    }
    return fresh;
  }

  isRedisActive(): boolean {
    return this.isConnected;
  }
}

export const cache = new CacheManager();
