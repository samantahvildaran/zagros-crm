import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from 'crypto';

@Injectable()
export class SmsCryptoService {
  constructor(private readonly config: ConfigService) {}

  private getKey(): Buffer {
    const configured = this.config.get<string>('SMS_ENCRYPTION_KEY')?.trim();

    if (!configured) {
      throw new InternalServerErrorException(
        'SMS_ENCRYPTION_KEY در تنظیمات سرور تعریف نشده است',
      );
    }

    return createHash('sha256').update(configured, 'utf8').digest();
  }

  encrypt(value: string): string {
    const iv = randomBytes(12);
    const cipher = createCipheriv('aes-256-gcm', this.getKey(), iv);
    const encrypted = Buffer.concat([
      cipher.update(value, 'utf8'),
      cipher.final(),
    ]);
    const tag = cipher.getAuthTag();

    return [
      iv.toString('base64url'),
      tag.toString('base64url'),
      encrypted.toString('base64url'),
    ].join('.');
  }

  decrypt(payload: string): string {
    try {
      const [ivPart, tagPart, encryptedPart] = payload.split('.');

      if (!ivPart || !tagPart || !encryptedPart) {
        throw new Error('invalid encrypted payload');
      }

      const decipher = createDecipheriv(
        'aes-256-gcm',
        this.getKey(),
        Buffer.from(ivPart, 'base64url'),
      );

      decipher.setAuthTag(Buffer.from(tagPart, 'base64url'));

      const decrypted = Buffer.concat([
        decipher.update(Buffer.from(encryptedPart, 'base64url')),
        decipher.final(),
      ]);

      return decrypted.toString('utf8');
    } catch {
      throw new InternalServerErrorException(
        'اطلاعات محرمانه سامانه پیام کوتاه قابل بازیابی نیست',
      );
    }
  }
}
