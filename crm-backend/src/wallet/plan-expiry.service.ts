import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { WalletService } from './wallet.service';

@Injectable()
export class PlanExpiryService {
  private readonly logger = new Logger(PlanExpiryService.name);

  constructor(private readonly walletService: WalletService) {}

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async handlePlanExpiry() {
    const count = await this.walletService.checkAndExpirePlans();
    if (count > 0) {
      this.logger.log(`${count} پلن منقضی شد`);
    }
  }
}
