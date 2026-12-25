import { BadRequestException } from '@nestjs/common';
export function pagination(query: { page?: unknown; limit?: unknown }) {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 25));
  if (!Number.isInteger(page) || !Number.isInteger(limit))
    throw new BadRequestException('صفحه‌بندی معتبر نیست');
  return { page, limit, skip: (page - 1) * limit };
}
export type Paginated<T> = {
  items: T[];
  total: number;
  page: number;
  limit: number;
};
