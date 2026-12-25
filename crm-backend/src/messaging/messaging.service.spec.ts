import { BadRequestException } from '@nestjs/common';
import { MessagingService } from './messaging.service';

describe('MessagingService', () => {
  const service = Object.create(MessagingService.prototype) as MessagingService;

  it('normalizes Iranian mobile variants consistently', () => {
    expect((service as any).normalizeMobile('+989121234567')).toBe(
      '09121234567',
    );
    expect((service as any).normalizeMobile('9121234567')).toBe('09121234567');
    expect((service as any).normalizeMobile('00989121234567')).toBe(
      '09121234567',
    );
  });

  it('rejects invalid opt-out numbers before touching persistence', async () => {
    await expect(service.optOut('tenant-1', '123')).rejects.toThrow(
      BadRequestException,
    );
  });

  it('rejects provider callbacks without a recipient or terminal status', async () => {
    await expect(
      service.handleProviderCallback({ status: 'sent' }),
    ).rejects.toThrow(BadRequestException);
  });
});
