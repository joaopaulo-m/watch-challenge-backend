import { Request, Response, NextFunction } from 'express'

import { AppError } from '@/shared/errors/app-error'

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      status: 'error',
      code: error.code,
      message: error.message,
    })
  }

  if (error.name === 'PrismaClientKnownRequestError') {
    // @ts-expect-error Prisma error
    if (error.code === 'P2002') {
      return res.status(409).json({
        status: 'error',
        code: 'UNIQUE_CONSTRAINT_VIOLATION',
        message: 'Resource already exists',
      })
    }
  }

  console.error('Unexpected error:', error)
  
  return res.status(500).json({
    status: 'error',
    code: 'INTERNAL_SERVER_ERROR',
    message: process.env.NODE_ENV === 'production' 
      ? 'Internal server error' 
      : error.message,
  })

  next()
}