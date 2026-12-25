import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export type CatalogProductUnit = 'ton' | 'kg' | 'meter' | 'liter';
export type CatalogInventoryStockUnit =
  'pallet' | 'carton' | 'ton' | 'kg' | 'meter' | 'liter';
export type QuoteDiscountType = 'percent' | 'amount';
export type QuoteSettlementMethod = 'cash' | 'check' | 'credit';
export type QuoteRemainderMethod = 'cash' | 'check';

@Entity('catalog_factories')
export class CatalogFactory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @Column({ type: 'varchar', nullable: true })
  logoUrl: string | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('catalog_brands')
export class CatalogBrand {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @Column({ type: 'varchar', nullable: true })
  logoUrl: string | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('catalog_specs')
export class CatalogSpec {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @Column({ type: 'varchar', default: 'select' })
  inputType: 'select' | 'number' | 'range' | 'text';

  @Column({ type: 'jsonb', default: () => "'[]'" })
  values: string[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('catalog_product_categories')
export class CatalogProductCategory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', unique: true })
  name: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('catalog_warehouses')
export class CatalogWarehouse {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', unique: true })
  name: string;

  @Column({ type: 'text' })
  address: string;

  @Column({ type: 'varchar', length: 11 })
  phone: string;

  @Column({ type: 'varchar', length: 160 })
  managerName: string;

  @Column({ type: 'varchar', length: 11 })
  managerPhone: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('catalog_products')
@Index('IDX_catalog_products_factory_id', ['factoryId'])
@Index('IDX_catalog_products_category_id', ['categoryId'])
export class CatalogProduct {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'integer' })
  factoryId: number;

  @Column({ type: 'integer', nullable: true })
  categoryId: number | null;

  @Column({ type: 'integer', nullable: true })
  brandId: number | null;

  @Column({ type: 'varchar', length: 20, default: 'kg' })
  unit: CatalogProductUnit;

  @Column({ type: 'jsonb', default: () => "'{}'" })
  specifications: Record<string, string>;

  @Column({ type: 'varchar', nullable: true })
  imageUrl: string | null;

  @Column({ type: 'boolean', default: true })
  available: boolean;

  @Column({ type: 'numeric', default: 0 })
  cashPrice: number;

  @Column({ type: 'numeric', default: 0 })
  creditPrice: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('catalog_inventory')
@Index('UQ_catalog_inventory_product_warehouse', ['productId', 'warehouseId'], {
  unique: true,
})
@Index('IDX_catalog_inventory_product_id', ['productId'])
@Index('IDX_catalog_inventory_warehouse_id', ['warehouseId'])
export class CatalogInventory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'integer' })
  productId: number;

  @Column({ type: 'integer' })
  warehouseId: number;

  @Column({ type: 'numeric', precision: 18, scale: 3, default: 0 })
  quantity: number;

  @Column({ type: 'varchar', length: 20, default: 'carton' })
  stockUnit: CatalogInventoryStockUnit;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('commission_rules')
@Index(
  'UQ_commission_rules_product_category_manufacturer',
  ['productCategoryId', 'manufacturerId'],
  { unique: true },
)
@Index('IDX_commission_rules_product_category_id', ['productCategoryId'])
@Index('IDX_commission_rules_manufacturer_id', ['manufacturerId'])
export class CommissionRule {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'product_category_id', type: 'integer' })
  productCategoryId: number;

  @Column({ name: 'manufacturer_id', type: 'integer' })
  manufacturerId: number;

  @Column({
    name: 'commission_rate',
    type: 'numeric',
    precision: 5,
    scale: 2,
  })
  commissionRate: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}

@Entity('sales_quotes')
export class SalesQuote {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar' })
  ownerId: string;

  @Column({ type: 'uuid', nullable: true })
  customerId: string | null;

  @Column({ type: 'varchar' })
  customerName: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  customerPhone: string | null;

  @Column({ type: 'date' })
  quoteDate: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'jsonb', default: () => "'[]'" })
  items: Array<{
    productId: number;
    name: string;
    quantity: number;
    price: number;
    unit?: CatalogProductUnit;
  }>;

  @Column({ type: 'numeric', default: 0 })
  subtotal: number;

  @Column({ type: 'varchar', default: 'percent' })
  discountType: QuoteDiscountType;

  @Column({ type: 'numeric', default: 0 })
  discountValue: number;

  @Column({ type: 'numeric', default: 0 })
  discountAmount: number;

  @Column({ type: 'numeric', default: 0 })
  total: number;

  @Column({ type: 'varchar', default: 'cash' })
  settlementMethod: QuoteSettlementMethod;

  @Column({ type: 'numeric', default: 0 })
  creditAmount: number;

  @Column({ type: 'numeric', default: 0 })
  remainderAmount: number;

  @Column({ type: 'varchar', nullable: true })
  remainderMethod: QuoteRemainderMethod | null;

  @Column({ type: 'varchar', default: 'draft' })
  status:
    | 'draft'
    | 'submitted'
    | 'financial_approved'
    | 'manager_approved'
    | 'awaiting_customer'
    | 'customer_approved';

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
