import { Request, Response, NextFunction } from 'express'

import { redis } from '@/shared/redis/client'

interface RateLimitOptions {
  windowMs: number;
  max: number;
  message?: string;
}

export const createRateLimiter = (options: RateLimitOptions) => {
  const {
    windowMs = 60000,
    max = 60,
    message = 'Too many requests, please try again later',
  } = options

  return async (req: Request, res: Response, next: NextFunction) => {
    const identifier = req.user?.account_id
      ? `user:${req.user.account_id}`
      : `ip:${req.ip || req.socket.remoteAddress}`

    const key = `rate:${identifier}`
    const now = Date.now()

    const count = await redis.incr(key)

    if (count === 1) {
      await redis.pexpire(key, windowMs)
    }

    const ttlMs = await redis.pttl(key)
    const resetTime = new Date(now + ttlMs).toISOString()

    res.setHeader('X-RateLimit-Limit', max)
    res.setHeader('X-RateLimit-Remaining', Math.max(0, max - count))
    res.setHeader('X-RateLimit-Reset', resetTime)

    if (count > max) {
      res.setHeader('Retry-After', Math.ceil(ttlMs / 1000))

      return res.status(429).json({
        status: 'error',
        code: 'RATE_LIMIT_EXCEEDED',
        message,
        retryAfter: Math.ceil(ttlMs / 1000),
      })
    }

    return next()
  }
}

export const generalRateLimiter = createRateLimiter({
  windowMs: 60000,
  max: 250,
  message: 'Too many requests from this IP, please try again in a minute',
})

export const authRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Too many login attempts, please try again in 15 minutes',
})

export const strictRateLimiter = createRateLimiter({
  windowMs: 60000,
  max: 10,
  message: 'Rate limit exceeded for this operation',
})
