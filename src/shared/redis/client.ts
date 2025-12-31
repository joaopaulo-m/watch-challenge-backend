import Redis from 'ioredis'

class RedisClient {
  private static instance: Redis | null = null
  
  private constructor() {}

  static getInstance(): Redis {
    if (!RedisClient.instance) {
      RedisClient.instance = new Redis({
        host: process.env.REDIS_HOST ?? '127.0.0.1',
        port: Number(process.env.REDIS_PORT ?? 6379),
        password: process.env.REDIS_PASSWORD,
        enableReadyCheck: true,
        maxRetriesPerRequest: 3,
        retryStrategy: (times) => {
          const delay = Math.min(times * 50, 2000)
          return delay
        },
        lazyConnect: false,
        keepAlive: 30000,
      })

      RedisClient.instance.on('connect', () => {
        console.log('Redis connected')
      })

      RedisClient.instance.on('error', (err) => {
        console.error('Redis connection error:', err)
      })

      RedisClient.instance.on('close', () => {
        console.log('Redis connection closed')
      })
    }

    return RedisClient.instance
  }

  static async disconnect(): Promise<void> {
    if (RedisClient.instance) {
      await RedisClient.instance.quit()
      RedisClient.instance = null
    }
  }

  // Health check
  static async isHealthy(): Promise<boolean> {
    try {
      const client = RedisClient.getInstance()
      await client.ping()
      return true
    } catch {
      return false
    }
  }
}

export const redis = RedisClient.getInstance()
export { RedisClient }