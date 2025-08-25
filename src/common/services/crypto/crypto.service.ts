import { Injectable } from '@nestjs/common';
import { createDecipheriv, randomUUID } from 'crypto';
import { createCipheriv, randomBytes } from 'crypto';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';

@Injectable()
export class CryptoService {
  constructor(private configService: ConfigService) {}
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

  encryptValue(value: string) {
    const iv = randomBytes(16);

    const key = this.getKeyFromEnv();

    const cipher = createCipheriv('aes-256-ctr', key, iv);

    const encryptedValue = Buffer.concat([
      cipher.update(value),
      cipher.final(),
    ]);

    return iv.toString('hex') + ':' + encryptedValue.toString('hex');
  }

  decryptValue(encryptedValue: string, iv: string) {
    const key = this.getKeyFromEnv();

    const decipher = createDecipheriv('aes-256-ctr', key, iv);

    const encryptedValueBuffer = Buffer.from(encryptedValue, 'hex');

    const decryptedValue = Buffer.concat([
      decipher.update(encryptedValueBuffer),
      decipher.final(),
    ]);

    return decryptedValue;
  }

  private getKeyFromEnv() {
    const keyString = this.configService.get<string>('ENCRPYT_KEY');

    if (!keyString) {
      throw new Error('Encryption key is not set in configuration');
    }

    const key = Buffer.from(keyString, 'hex');

    return key;
  }
}
