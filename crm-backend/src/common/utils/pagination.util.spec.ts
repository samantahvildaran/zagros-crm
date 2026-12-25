import { BadRequestException } from '@nestjs/common';
import { pagination } from './pagination.util';
describe('pagination', () => {
  it('uses safe defaults', () =>
    expect(pagination({})).toEqual({ page: 1, limit: 25, skip: 0 }));
  it('caps limit at 100', () =>
    expect(pagination({ page: 2, limit: 1000 })).toEqual({
      page: 2,
      limit: 100,
      skip: 100,
    }));
  it('rejects non integer values', () =>
    expect(() => pagination({ page: '1.5' })).toThrow(BadRequestException));
});
