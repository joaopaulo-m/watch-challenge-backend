import { IJwtService } from '@/application/services/jwt-service'

export class JwtServiceMock implements IJwtService {
  async sign(accountId: string): Promise<string> {
    return `token-${JSON.stringify({ account_id: accountId })}`
  }

  async verify<T = unknown>(token: string): Promise<T> {
    const raw = token.replace('token-', '')
    return JSON.parse(raw) as T
  }
}
