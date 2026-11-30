import { Redis } from "ioredis";

class CacheManager {
  private redis: Redis | null = null;
  private memoryFallback: Map<string, { value: any; expiry: number }> = new Map();
  private isConnected = false;

  constructor() {
    const redisUrl = process.env.REDIS_URL || "redis://127.0.0.1:6379";
    try {
      this.redis = new Redis(redisUrl, {
        maxRetriesPerRequest: 2,
        connectTimeout: 3000,
        retryStrategy(times) {
          if (times > 5) return null; // stop retrying after 5 attempts
          return Math.min(times * 200, 2000);
        },
        lazyConnect: true,
      });

      this.redis.connect().then(() => {
        this.isConnected = true;
        console.log(`[Redis] Connected successfully to ${redisUrl}`);
      }).catch((err) => {
        this.isConnected = false;
        console.warn(`[Redis] Failed to connect to Redis (${err.message}). Using resilient in-memory fallback cache.`);
      });

      this.redis.on("error", (err) => {
        this.isConnected = false;
        console.warn(`[Redis Error]: ${err.message}`);
      });

      this.redis.on("ready", () => {
        this.isConnected = true;
      });

      this.redis.on("close", () => {
        this.isConnected = false;
      });
    } catch (err: any) {
      console.warn(`[Redis Init Warning]: ${err.message}. Using resilient in-memory cache.`);
    }
  }

  async get<T = any>(key: string): Promise<T | null> {
    if (this.isConnected && this.redis) {
      try {
        const val = await this.redis.get(key);
        if (val) return JSON.parse(val) as T;
      } catch (err) {
        console.warn(`[Redis Get Fallback] ${key}`);
      }
    }

    const item = this.memoryFallback.get(key);
    if (!item) return null;
    if (Date.now() > item.expiry) {
      this.memoryFallback.delete(key);
      return null;
    }
    return item.value as T;
  }

  async set(key: string, value: any, ttlSeconds = 300): Promise<void> {
    const serialized = JSON.stringify(value);
    if (this.isConnected && this.redis) {
      try {
        await this.redis.setex(key, ttlSeconds, serialized);
        return;
      } catch (err) {
        console.warn(`[Redis Set Fallback] ${key}`);
      }
    }

    this.memoryFallback.set(key, {
      value,
      expiry: Date.now() + ttlSeconds * 1000,
    });
  }

  async del(key: string): Promise<void> {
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
