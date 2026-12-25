import { duplicateMatchReason, normalizeIranPhone } from './lead-dedup.util';

describe('AI lead normalization and deduplication', () => {
  it.each([
    ['۰۹۱۲۱۲۳۴۵۶۷', '989121234567'],
    ['+98 912 123 4567', '989121234567'],
    ['00989121234567', '989121234567'],
  ])('normalizes Iranian phone %s', (input, expected) => {
    expect(normalizeIranPhone(input)).toBe(expected);
  });

  it('matches in deterministic email, phone, then exact-name order', () => {
    expect(
      duplicateMatchReason(
        { email: 'USER@Test.COM' },
        { email: 'user@test.com' },
      ),
    ).toBe('email');
    expect(
      duplicateMatchReason(
        { phone: '۰۹۱۲۱۲۳۴۵۶۷' },
        { phone: '+989121234567' },
      ),
    ).toBe('phone');
    expect(
      duplicateMatchReason(
        { firstName: 'Ali', lastName: 'Rezaei' },
        { firstName: 'ali', lastName: 'rezaei' },
      ),
    ).toBe('name');
  });
});
