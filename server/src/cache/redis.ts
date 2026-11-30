/**
 * In-Memory High-Speed Cache Manager for NSCT Pulse
 * Pure in-memory caching with TTL expiry (Zero external Redis dependency, 100% Vercel Serverless Ready)
 */
class CacheManager {
  private memory: Map<string, { value: any; expiry: number }> = new Map();

  async get<T = any>(key: string): Promise<T | null> {
    const item = this.memory.get(key);
    if (!item) return null;
    if (Date.now() > item.expiry) {
      this.memory.delete(key);
      return null;
    }
    return item.value as T;
  }

  async set(key: string, value: any, ttlSeconds = 300): Promise<void> {
    this.memory.set(key, {
      value,
      expiry: Date.now() + ttlSeconds * 1000,
    });
  }

  async del(key: string): Promise<void> {
    this.memory.delete(key);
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
    return false;
  }
}

export const cache = new CacheManager();
