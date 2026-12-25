import 'reflect-metadata';
import { config as loadEnv } from 'dotenv';
import { resolve } from 'path';
import { DataSource } from 'typeorm';
import {
  CatalogBrand,
  CatalogFactory,
  CatalogInventory,
  CatalogProduct,
  CatalogProductCategory,
  CatalogSpec,
  CatalogWarehouse,
  CommissionRule,
  SalesQuote,
} from '../admin/catalog.entities';

// TypeORM CLI Nest ConfigModule را اجرا نمی‌کند؛ .env را صریحاً لود کن
loadEnv({ path: resolve(__dirname, '../../.env') });

const password = process.env.DB_PASSWORD;
if (typeof password !== 'string') {
  throw new Error(
    'DB_PASSWORD must be a string. Ensure .env is present and loaded for migrations.',
  );
}

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  username: process.env.DB_USERNAME,
  password,
  database: process.env.DB_DATABASE,
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: true } : false,
  synchronize: false,
  migrationsTransactionMode: 'each',
  entities: [
    __dirname + '/../**/*.entity{.ts,.js}',
    CatalogFactory,
    CatalogBrand,
    CatalogSpec,
    CatalogProductCategory,
    CatalogWarehouse,
    CatalogProduct,
    CatalogInventory,
    CommissionRule,
    SalesQuote,
  ],
  migrations: [__dirname + '/migrations/*{.ts,.js}'],
  migrationsTableName: 'typeorm_migrations',
});
