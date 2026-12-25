import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan } from 'typeorm';
import { SecurityNonce } from './entities/nonce.entity';
import * as crypto from 'crypto';

@Injectable()
export class SecurityService {
  private readonly logger = new Logger(SecurityService.name);

  // حداکثر اختلاف زمان مجاز (۵ دقیقه)
  private readonly MAX_TIME_DIFF = 5 * 60 * 1000;

  // نرخ مجاز درخواست (۱۰۰ درخواست در دقیقه)
  private requestCounts = new Map<string, { count: number; resetAt: number }>();

  constructor(
    @InjectRepository(SecurityNonce)
    private nonceRepository: Repository<SecurityNonce>,
  ) {}

  /**
   * Verify HMAC Signature
   */
  verifySignature(
    body: any,
    timestamp: string,
    nonce: string,
    signature: string,
    secretKey: string,
    method: string,
    path: string,
  ): boolean {
    // ساخت payload
    const payload = `${method}|${path}|${JSON.stringify(body || {})}|${timestamp}|${nonce}`;

    // محاسبه signature مورد انتظار
    const expectedSignature = crypto
      .createHmac('sha256', secretKey)
      .update(payload)
      .digest('hex');

    return crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature),
    );
  }

  /**
   * Verify Timestamp (Replay Protection)
   */
  verifyTimestamp(timestamp: string): boolean {
    const now = Date.now();
    const requestTime = parseInt(timestamp, 10) * 1000;

    if (isNaN(requestTime)) return false;

    const diff = Math.abs(now - requestTime);
    return diff <= this.MAX_TIME_DIFF;
  }

  /**
   * Verify Nonce (Replay Protection)
   */
  async verifyNonce(nonce: string, userId: string): Promise<boolean> {
    // چک اینکه nonce قبلاً استفاده نشده باشه
    const existing = await this.nonceRepository.findOne({
      where: { nonce },
    });

    if (existing) {
      this.logger.warn(`Replay attack detected! Nonce: ${nonce}`);
      return false;
    }

    // ذخیره nonce
    const expiresAt = new Date(Date.now() + this.MAX_TIME_DIFF);
    await this.nonceRepository.save({
      nonce,
      userId,
      expiresAt,
    });

    // پاکسازی nonce های قدیمی
    await this.nonceRepository.delete({
      expiresAt: LessThan(new Date()),
    });

    return true;
  }

  /**
   * Rate Limiting
   */
  checkRateLimit(userId: string, maxRequests: number = 100): boolean {
    const now = Date.now();
    const key = `rate:${userId}`;

    let record = this.requestCounts.get(key);

    if (!record || now > record.resetAt) {
      // ریست کردن شمارنده هر دقیقه
      record = { count: 0, resetAt: now + 60000 };
      this.requestCounts.set(key, record);
    }

    record.count++;

    if (record.count > maxRequests) {
      this.logger.warn(`Rate limit exceeded for user ${userId}`);
      return false;
    }

    return true;
  }

  /**
   * Verify IP (اختیاری)
   */
  verifyIp(clientIp: string, allowedIps: string[]): boolean {
    if (!allowedIps || allowedIps.length === 0) return true;
    return allowedIps.includes(clientIp);
  }
}
