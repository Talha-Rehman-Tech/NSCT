/**
 * Upstash Serverless Redis & In-Memory Fallback Cache for Next.js App Router
 * 100% Free on Upstash (10,000 commands/day, zero credit card)
 */

class ServerlessCache {
  private memoryFallback = new Map<string, { value: any; expiry: number }>();
  private upstashUrl: string | null = null;
  private upstashToken: string | null = null;

  constructor() {
    this.upstashUrl =
      process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || null;
    this.upstashToken =
      process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || null;
  }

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
        cache: "no-store",
      });

      if (!res.ok) return null;
      const data = await res.json();
      return data?.result;
    } catch {
      return null;
    }
  }

  async get<T = any>(key: string): Promise<T | null> {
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

    if (this.upstashUrl && this.upstashToken) {
      await this.executeUpstash(["SET", key, serialized, "EX", ttlSeconds]);
      return;
    }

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
    this.memoryFallback.delete(key);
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
