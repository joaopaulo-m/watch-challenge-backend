import jwt from 'jsonwebtoken'

import type { IJwtService } from '@/application/services/jwt-service'

export class JwtAdapter implements IJwtService {
  constructor(private readonly secret: string) {}

  async sign(accountId: string): Promise<string> {
    return jwt.sign({
      account_id: accountId
    }, this.secret, {
      expiresIn: '30d'
    })
  }

  async verify<T = any>(token: string): Promise<T> {
    return jwt.verify(token, this.secret) as T
  }
}