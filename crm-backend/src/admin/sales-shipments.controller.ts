import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { AdminKeyGuard } from './admin-key.guard';
import { SalesShipmentsService } from './sales-shipments.service';

@Controller('admin/shipments')
@UseGuards(AdminKeyGuard)
export class SalesShipmentsController {
  constructor(private readonly shipments: SalesShipmentsService) {}

  @Get()
  list(
    @Query('q') q?: string,
    @Query('ownerId') ownerId?: string,
    @Query('status') status?: string,
    @Query('dateFrom') dateFrom?: string,
    @Query('dateTo') dateTo?: string,
    @Query('page') page?: string,
  ) {
    return this.shipments.list({
      q,
      ownerId,
      status,
      dateFrom,
      dateTo,
      page: page ? Number(page) : undefined,
    });
  }

  @Post()
  save(@Body() body: any) {
    return this.shipments.save(body);
  }
}
