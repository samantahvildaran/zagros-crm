import { Injectable, OnModuleInit } from '@nestjs/common';
import { PlansService } from './plans.service';

@Injectable()
export class PlansSeed implements OnModuleInit {
  constructor(private readonly plansService: PlansService) {}

  async onModuleInit() {
    await this.plansService.seedPlans();
  }
}
