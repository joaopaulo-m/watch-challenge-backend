import bcrypt from 'bcryptjs'

import type { IHashService } from '@/application/services/hash-service'

export class BcryptHashService implements IHashService {
  constructor(private readonly salt: number = 12) {}

  async hash(value: string): Promise<string> {
    return bcrypt.hash(value, this.salt)
  }

  async compare(value: string, hash: string): Promise<boolean> {
    return bcrypt.compare(value, hash)
  }
}
