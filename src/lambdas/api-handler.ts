import { APIGatewayProxyHandler, APIGatewayProxyEvent, Context } from 'aws-lambda'
import serverless from 'serverless-http'

import { app } from '@/main/app'
import { RedisClient } from '@/shared/redis/client'

let serverlessHandler: ReturnType<typeof serverless> | null = null

const getServerlessHandler = () => {
  if (!serverlessHandler) {
    serverlessHandler = serverless(app, {
      // @ts-expect-error Serverless
      request(request, event, context) {
        request.awsEvent = event
        request.awsContext = context
      },
    })
  }
  return serverlessHandler
}


// @ts-expect-error Serverless
export const handler: APIGatewayProxyHandler = async (
  event: APIGatewayProxyEvent,
  context: Context
) => {
  context.callbackWaitsForEmptyEventLoop = false

  const isRedisHealthy = await RedisClient.isHealthy()
  if (!isRedisHealthy) {
    console.warn('Redis not healthy')
  }

  try {
    const handler = getServerlessHandler()
    return await handler(event, context)
  } catch (error) {
    console.error('Lambda handler error:', error)
    
    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        status: 'error',
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An unexpected error occurred',
      }),
    }
  }
}

export const healthCheck: APIGatewayProxyHandler = async () => {
  const checks = {
    redis: await RedisClient.isHealthy(),
    timestamp: new Date().toISOString(),
  }

  const isHealthy = checks.redis

  return {
    statusCode: isHealthy ? 200 : 503,
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      status: isHealthy ? 'healthy' : 'unhealthy',
      checks,
    }),
  }
}