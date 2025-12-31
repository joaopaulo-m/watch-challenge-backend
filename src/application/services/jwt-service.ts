export interface IJwtService {
  sign(accountId: string): Promise<string>
  verify<T = unknown>(token: string): Promise<T>
}