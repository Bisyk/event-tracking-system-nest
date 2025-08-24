import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class CryptoService {
  async hashValue(value: string): Promise<string> {
    const saltOrRounds = 10;
    const hash = await bcrypt.hash(value, saltOrRounds);

    return hash;
  }

  async verifyValue(value: string, hashedValue: string): Promise<boolean> {
    const isMatch = await bcrypt.compare(value, hashedValue);

    return isMatch;
  }

  generateApiKey() {
    return randomUUID();
  }
}
