import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { ProductRequest } from './product-request.entity';

@Injectable()
export class ProductRequestsService {
  constructor(
    @InjectRepository(ProductRequest)
    private repo: Repository<ProductRequest>,
    private dataSource: DataSource,
  ) {}

  list(userId?: string, q?: any) {
    const qb = this.repo
      .createQueryBuilder('r')
      .orderBy('r.createdAt', 'DESC')
      .addOrderBy('r.id', 'DESC');

    if (userId) {
      qb.where('r.userId = :userId', { userId });
    }

    if (q?.status) {
      qb.andWhere('r.status = :status', { status: q.status });
    }

    if (q?.search) {
      qb.andWhere(
        '(r.factory ILIKE :s OR r.city ILIKE :s OR r.province ILIKE :s)',
        { s: `%${q.search}%` },
      );
    }

    return qb.getMany();
  }

  async findOne(id: number, userId?: string) {
    const request = await this.repo.findOneBy(userId ? { id, userId } : { id });
    if (!request) {
      throw new NotFoundException('درخواست کالا یافت نشد');
    }
    return request;
  }

  async create(userId: string, b: any) {
    const customerId = b.customerId ? String(b.customerId) : null;
    const customerName = String(b.customerName || '').trim();
    if (!customerId || !customerName) throw new BadRequestException('مشتری درخواست را انتخاب کنید');
    const items = Array.isArray(b.items) ? b.items : [];
    if (!items.length) throw new BadRequestException('حداقل یک کالا الزامی است');

    return this.dataSource.transaction(async (manager) => {
      for (const item of items) {
        const productId = Number(item.productId);
        const warehouseId = Number(item.warehouseId);
        const quantity = Number(item.quantity);
        if (!Number.isInteger(productId) || !Number.isInteger(warehouseId) || !Number.isFinite(quantity) || quantity <= 0) {
          throw new BadRequestException('کالا، انبار و مقدار درخواست نامعتبر است');
        }
        const result = await manager.query(
          `UPDATE catalog_inventory
           SET quantity = quantity - $1, "updatedAt" = NOW()
           WHERE "productId" = $2 AND "warehouseId" = $3 AND quantity >= $1`,
          [quantity, productId, warehouseId],
        );
        if (!Number(result?.rowCount ?? result?.[1] ?? 0)) {
          throw new BadRequestException(`موجودی «${item.product || 'کالا'}» در انبار انتخاب‌شده کافی نیست`);
        }
      }
      return manager.save(ProductRequest, manager.create(ProductRequest, {
        ...b,
        userId,
        customerId,
        customerName,
        status: 'pending',
        items,
      }));
    });
  }

  approve(id: number) {
    return this.repo.findOneBy({ id }).then((r) => {
      if (!r) throw new NotFoundException();
      r.status = 'approved';
      return this.repo.save(r);
    });
  }

  async reject(id: number) {
    const r = await this.repo.findOneBy({ id });
    if (!r) {
      throw new NotFoundException('درخواست کالا یافت نشد');
    }
    if (r.status !== 'pending') {
      throw new BadRequestException(
        'فقط درخواست‌های در انتظار بررسی قابل رد هستند',
      );
    }
    r.status = 'rejected';
    return this.repo.save(r);
  }

  async proforma(id: number, userId?: string, proformaId?: number) {
    const r = await this.repo.findOneBy(userId ? { id, userId } : { id });
    if (!r) {
      throw new NotFoundException('درخواست کالا یافت نشد');
    }
    if (r.status !== 'approved') {
      throw new BadRequestException('درخواست باید ابتدا تأیید شود');
    }
    r.status = 'proforma';
    if (proformaId) {
      r.proformaId = proformaId;
    }
    return this.repo.save(r);
  }
}
