import {
  Controller,
  Get,
  Header,
  ServiceUnavailableException,
} from '@nestjs/common';
import { AppService } from './app.service';
import { DataSource } from 'typeorm';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly db: DataSource,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health/live')
  liveness() {
    return {
      success: true,
      message: 'FoundryCRM API is running',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }

  @Get('health/ready')
  async readiness() {
    try {
      await this.db.query('SELECT 1');

      return {
        status: 'ready',
        postgres: 'up',
        redis: 'not_required',
      };
    } catch {
      throw new ServiceUnavailableException({ status: 'not_ready' });
    }
  }

  @Get('metrics')
  @Header('Content-Type', 'text/plain; version=0.0.4; charset=utf-8')
  metricsEndpoint() {
    return [
      '# HELP foundrycrm_up Whether the API process is running.',
      '# TYPE foundrycrm_up gauge',
      'foundrycrm_up 1',
      '# HELP foundrycrm_uptime_seconds API process uptime in seconds.',
      '# TYPE foundrycrm_uptime_seconds gauge',
      `foundrycrm_uptime_seconds ${Math.floor(process.uptime())}`,
      '',
    ].join('\n');
  }
}
