import { BadRequestException } from '@nestjs/common';
import { MarketingSettingsService } from './marketing-settings.service';

describe('MarketingSettingsService', () => {
  const repo: any = {
    findOne: jest.fn(),
    create: jest.fn((x) => x),
    save: jest.fn(async (x) => x),
  };
  beforeEach(() => jest.clearAllMocks());
  it('keeps settings tenant-scoped and upserts allowed keys', async () => {
    repo.findOne.mockResolvedValue(null);
    await new MarketingSettingsService(repo).upsert(
      'tenant-a',
      'permanent_discount',
      { active: true },
    );
    expect(repo.findOne).toHaveBeenCalledWith({
      where: { userId: 'tenant-a', key: 'permanent_discount' },
    });
    expect(repo.create).toHaveBeenCalledWith({
      userId: 'tenant-a',
      key: 'permanent_discount',
      value: { active: true },
    });
  });
  it('rejects unknown keys and array values', async () => {
    const service = new MarketingSettingsService(repo);
    await expect(service.get('tenant-a', 'unknown')).rejects.toBeInstanceOf(
      BadRequestException,
    );
    await expect(
      service.upsert('tenant-a', 'seasonal_calendar', [] as any),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
  it('rejects out-of-range discounts even for disabled levels', async () => {
    const service = new MarketingSettingsService(repo);
    await expect(
      service.upsert('tenant-a', 'permanent_discount', {
        targetLevels: {
          bronze: false,
          silver: false,
          gold: true,
          diamond: false,
        },
        discountByLevel: { bronze: 101, silver: 0, gold: 5, diamond: 0 },
      }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});
