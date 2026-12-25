import {
  addToman,
  assertPositiveToman,
  subToman,
  toTomanInt,
  usdToTomanCeil,
} from './money.util';

describe('money.util', () => {
  describe('toTomanInt', () => {
    it('truncates decimals toward zero', () => {
      expect(toTomanInt(12.9)).toBe(12);
      expect(toTomanInt('1000.7')).toBe(1000);
    });

    it('handles comma-separated strings and empty', () => {
      expect(toTomanInt('1,250,000')).toBe(1_250_000);
      expect(toTomanInt(null)).toBe(0);
      expect(toTomanInt('')).toBe(0);
    });

    it('rejects non-finite values', () => {
      expect(() => toTomanInt(Number.NaN)).toThrow('مبلغ نامعتبر است');
    });
  });

  describe('assertPositiveToman', () => {
    it('enforces minimum purchase', () => {
      expect(assertPositiveToman(10_000, 10_000)).toBe(10_000);
      expect(() => assertPositiveToman(9999, 10_000)).toThrow();
    });
  });

  describe('usdToTomanCeil', () => {
    it('ceils so platform never undercharges', () => {
      // 0.00015 USD * 176900 = 26.535 → 27
      expect(usdToTomanCeil(0.00015, 176_900)).toBe(27);
    });

    it('returns at least 1 toman for tiny positive USD', () => {
      expect(usdToTomanCeil(0.0000001, 100_000)).toBe(1);
    });

    it('returns 0 for zero USD', () => {
      expect(usdToTomanCeil(0, 176_900)).toBe(0);
    });

    it('rejects invalid rate or amount', () => {
      expect(() => usdToTomanCeil(-1, 100)).toThrow();
      expect(() => usdToTomanCeil(1, 0)).toThrow();
    });
  });

  describe('add/sub', () => {
    it('works with decimal string balances from DB', () => {
      expect(addToman('1000.00', '250')).toBe(1250);
      expect(subToman('1000.00', 300)).toBe(700);
    });
  });
});
