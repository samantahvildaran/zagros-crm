import { Injectable, Logger } from '@nestjs/common';
import { usdToTomanCeil } from '../utils/money.util';

// نرخ لحظه‌ای دلار (USDT) به ریال از اردربوک نوبیتکس (میانگین بهترین
// خرید/فروش)، با کش کوتاه‌مدت تا هر پیام هوش مصنوعی باعث یک درخواست جدید
// به نوبیتکس نشود.
@Injectable()
export class CurrencyService {
  private readonly logger = new Logger(CurrencyService.name);
  // آخرین نرخ واقعی مشاهده‌شده - فقط برای زمانی که نوبیتکس در
  // اولین فراخوانی در دسترس نباشد و هیچ نرخ کش‌شده‌ای هم وجود نداشته باشد.
  private readonly FALLBACK_USD_TOMAN = 176900;
  private readonly CACHE_TTL_MS = 5 * 60 * 1000; // ۵ دقیقه

  private cachedRate: number | null = null;
  private cachedAt = 0;

  async getUsdToTomanRate(): Promise<number> {
    const now = Date.now();
    if (this.cachedRate && now - this.cachedAt < this.CACHE_TTL_MS) {
      return this.cachedRate;
    }

    try {
      const res = await fetch('https://apiv2.nobitex.ir/v3/orderbook/USDTIRT');
      if (!res.ok) {
        return this.cachedRate || this.FALLBACK_USD_TOMAN;
      }

      const data = (await res.json()) as {
        bids?: [string, string][];
        asks?: [string, string][];
      };
      const bestBid = parseFloat(data?.bids?.[0]?.[0] || '0');
      const bestAsk = parseFloat(data?.asks?.[0]?.[0] || '0');

      if (bestBid > 0 && bestAsk > 0) {
        const midRial = (bestBid + bestAsk) / 2;
        this.cachedRate = Math.round(midRial / 10); // ریال به ریال
        this.cachedAt = now;
        return this.cachedRate;
      }

      return this.cachedRate || this.FALLBACK_USD_TOMAN;
    } catch (error: any) {
      this.logger.warn(`Nobitex rate fetch failed: ${error?.message}`);
      return this.cachedRate || this.FALLBACK_USD_TOMAN;
    }
  }

  /** هزینه دلاری → ریال صحیح با سقف به بالا (جلوگیری از کم‌کسر شدن). */
  async usdToToman(usdAmount: number): Promise<number> {
    const rate = await this.getUsdToTomanRate();
    return usdToTomanCeil(usdAmount, rate);
  }

  async convertUsd(usdAmount: number): Promise<{
    rate: number;
    toman: number;
  }> {
    const rate = await this.getUsdToTomanRate();
    return { rate, toman: usdToTomanCeil(usdAmount, rate) };
  }
}
