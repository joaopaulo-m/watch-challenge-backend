import { Request, Response, NextFunction } from 'express'

import { JwtAdapter } from '@/infrastructure/services/jsonwebtoken'
import { UnauthorizedError } from '@/shared/errors/domain-errors'

const jwtService = new JwtAdapter(process.env.JWT_SECRET || '')

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader) {
      throw new UnauthorizedError('Token not provided')
    }

    const [scheme, token] = authHeader.split(' ')

    if (scheme !== 'Bearer' || !token) {
      throw new UnauthorizedError('Invalid token format. Use: Bearer <token>')
    }

    const payload = await jwtService.verify(token)

    req.user = {
      account_id: payload.account_id
    }

    next()
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      return res.status(error.statusCode).json({
        status: 'error',
        code: error.code,
        message: error.message,
      })
    }

    return res.status(401).json({
      status: 'error',
      code: 'UNAUTHORIZED',
      message: 'Invalid or expired token',
    })
  }
}