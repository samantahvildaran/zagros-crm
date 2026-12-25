import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CatalogProduct } from '../admin/catalog.entities';
import { SmartBundle } from './entities/smart-bundle.entity';

type NormalizedBundleProduct = {
  id: number;
  name: string;
  quantity: number;
};

@Injectable()
export class BundlesService {
  constructor(
    @InjectRepository(SmartBundle)
    private readonly repo: Repository<SmartBundle>,
    @InjectRepository(CatalogProduct)
    private readonly products: Repository<CatalogProduct>,
  ) {}

  private normalizeDiscountPercent(value: unknown) {
    const discountPercent = Number(value ?? 0);

    if (
      !Number.isFinite(discountPercent) ||
      discountPercent < 0 ||
      discountPercent > 90
    ) {
      throw new BadRequestException(
        'درصد تخفیف باندل باید عددی بین ۰ تا ۹۰ باشد',
      );
    }

    return discountPercent;
  }

  list(userId: string) {
    return this.repo.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async effectiveness(userId: string) {
    const rows = await this.list(userId);
    const impressions = rows.reduce(
      (sum, row) => sum + Number(row.impressions || 0),
      0,
    );
    const addAllCount = rows.reduce(
      (sum, row) => sum + Number(row.addAllCount || 0),
      0,
    );

    return {
      bundles: rows.length,
      impressions,
      addAllCount,
      conversionRate: impressions
        ? Number((addAllCount / impressions).toFixed(4))
        : 0,
    };
  }

  private normalizeProducts(
    sourceProductId: number,
    rawProducts: unknown,
  ): Array<{ id: number; quantity: number }> {
    if (!Array.isArray(rawProducts) || rawProducts.length === 0) {
      throw new BadRequestException(
        'محصول اصلی و حداقل یک محصول مکمل الزامی است',
      );
    }

    const products = rawProducts
      .map((product: any) => ({
        id: Number(product?.id),
        quantity: Math.min(
          99,
          Math.max(1, Math.floor(Number(product?.quantity || 1))),
        ),
      }))
      .filter(
        (product) =>
          Number.isInteger(product.id) &&
          product.id > 0 &&
          product.id !== sourceProductId &&
          Number.isInteger(product.quantity) &&
          product.quantity > 0,
      );

    if (
      products.length === 0 ||
      new Set(products.map((product) => product.id)).size !== products.length
    ) {
      throw new BadRequestException('محصولات مکمل تکراری یا نامعتبر هستند');
    }

    return products;
  }

  private async validateCatalogSelection(
    sourceProductId: number,
    rawProducts: unknown,
  ): Promise<{
    source: CatalogProduct;
    bundledProducts: NormalizedBundleProduct[];
  }> {
    if (!Number.isInteger(sourceProductId) || sourceProductId <= 0) {
      throw new BadRequestException(
        'محصول اصلی و حداقل یک محصول مکمل الزامی است',
      );
    }

    const normalized = this.normalizeProducts(sourceProductId, rawProducts);
    const ids = [sourceProductId, ...normalized.map((product) => product.id)];

    const catalogRows = await this.products.find({
      where: {
        id: In(ids),
        available: true,
      },
    });

    const catalogMap = new Map(
      catalogRows.map((product) => [Number(product.id), product]),
    );

    const source = catalogMap.get(sourceProductId);

    if (!source || normalized.some((product) => !catalogMap.has(product.id))) {
      throw new BadRequestException(
        'محصول اصلی و مکمل‌ها باید در کاتالوگ کارخانه فعال و قابل ارائه باشند',
      );
    }

    return {
      source,
      bundledProducts: normalized.map((product) => ({
        id: product.id,
        name: catalogMap.get(product.id)!.name,
        quantity: product.quantity,
      })),
    };
  }

  async create(userId: string, body: any) {
    const sourceProductId = Number(body?.sourceProductId);
    const { source, bundledProducts } = await this.validateCatalogSelection(
      sourceProductId,
      body?.bundledProducts,
    );

    const discountPercent = this.normalizeDiscountPercent(
      body?.discountPercent,
    );

    return this.repo.save(
      this.repo.create({
        userId,
        sourceProductId,
        sourceProductName: source.name,
        bundledProducts,
        discountPercent,
        status: body?.status === 'paused' ? 'paused' : 'active',
      }),
    );
  }

  async update(userId: string, id: string, body: any) {
    const row = await this.repo.findOne({ where: { id, userId } });

    if (!row) throw new NotFoundException('باندل یافت نشد');

    const sourceProductId = Number(
      body?.sourceProductId ?? row.sourceProductId,
    );
    const rawProducts =
      body?.bundledProducts === undefined
        ? row.bundledProducts
        : body.bundledProducts;

    const { source, bundledProducts } = await this.validateCatalogSelection(
      sourceProductId,
      rawProducts,
    );

    row.sourceProductId = sourceProductId;
    row.sourceProductName = source.name;
    row.bundledProducts = bundledProducts;
    row.discountPercent = this.normalizeDiscountPercent(
      body?.discountPercent ?? row.discountPercent ?? 0,
    );
    row.status = body?.status === 'paused' ? 'paused' : 'active';

    return this.repo.save(row);
  }

  async remove(userId: string, id: string) {
    const row = await this.repo.findOne({ where: { id, userId } });

    if (!row) throw new NotFoundException('باندل یافت نشد');

    await this.repo.remove(row);
    return { success: true };
  }
}
