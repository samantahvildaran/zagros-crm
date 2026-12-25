import { BundlesService } from './bundles.service';

describe('BundlesService', () => {
  const repo: any = {
    create: jest.fn((value) => value),
    save: jest.fn(async (value) => value),
    find: jest.fn(async () => []),
    findOne: jest.fn(async () => null),
    remove: jest.fn(),
  };
  const products: any = {
    find: jest.fn(async () => [
      { id: 10, name: 'Main', available: true },
      { id: 11, name: 'Add-on', available: true },
    ]),
  };
  beforeEach(() => jest.clearAllMocks());

  it('normalizes and clamps bundle quantities and discount', async () => {
    const service = new BundlesService(repo, products);
    await service.create('tenant-a', {
      sourceProductId: 10,
      sourceProductName: 'Main',
      discountPercent: 120,
      bundledProducts: [{ id: 11, name: 'Add-on', quantity: 120 }],
    });
    expect(repo.create).toHaveBeenCalledWith(
      expect.objectContaining({
        userId: 'tenant-a',
        discountPercent: 90,
        bundledProducts: [{ id: 11, name: 'Add-on', quantity: 99 }],
      }),
    );
  });

  it('reports tenant-scoped conversion metrics', async () => {
    repo.find.mockResolvedValueOnce([
      { impressions: 10, addAllCount: 2 },
      { impressions: 0, addAllCount: 1 },
    ]);
    const result = await new BundlesService(repo, {} as any).effectiveness(
      'tenant-a',
    );
    expect(result).toEqual({
      bundles: 2,
      impressions: 10,
      addAllCount: 3,
      conversionRate: 0.3,
    });
    expect(repo.find).toHaveBeenCalledWith({
      where: { userId: 'tenant-a' },
      order: { createdAt: 'DESC' },
    });
  });
});
