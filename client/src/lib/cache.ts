/**
 * High-Speed In-Memory Cache for Next.js App Router
 * Zero external Redis requirement, completely self-contained for Vercel
 */
class ServerlessCache {
  private memory = new Map<string, { value: any; expiry: number }>();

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
    if (cached !== null && cached !== undefined) return cached;
    const fresh = await fetcher();
    if (fresh !== null && fresh !== undefined) {
      await this.set(key, fresh, ttlSeconds);
    }
    return fresh;
  }
}

export const serverlessCache = new ServerlessCache();
