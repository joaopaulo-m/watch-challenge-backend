import { IHashService } from '@/application/services/hash-service'

export class HashServiceMock implements IHashService {
  public hashedValues = new Map<string, string>()

  async hash(plain: string): Promise<string> {
    const hashed = `hashed-${plain}`
    this.hashedValues.set(hashed, plain)
    return hashed
  }

  async compare(plain: string, hashed: string): Promise<boolean> {
    return hashed === `hashed-${plain}`
  }
}
