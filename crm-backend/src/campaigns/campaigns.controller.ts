import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  Param,
  Patch,
  Post,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AdminKeyGuard } from '../admin/admin-key.guard';
import { CampaignsService } from './campaigns.service';
@Controller('campaigns')
export class CampaignsController {
  constructor(
    private s: CampaignsService,
    private jwt: JwtService,
  ) {}
  u(a: string) {
    const token = a?.replace(/^Bearer\s+/i, '');
    if (!token) throw new UnauthorizedException('توکن ارسال نشده');
    try {
      const id = this.jwt.verify(token, {
        secret: process.env.JWT_SECRET,
      })?.sub;
      if (!id) throw 0;
      return String(id);
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
  }
  @Get() list(@Headers('authorization') a: string) {
    return this.s.list(this.u(a));
  }
  @Get('options') opts(@Headers('authorization') a: string) {
    this.u(a);
    return this.s.options();
  }
  @Get(':id') get(
    @Headers('authorization') a: string,
    @Param('id') id: string,
  ) {
    return this.s.get(id, this.u(a));
  }
  @Post() create(@Headers('authorization') a: string, @Body() b: any) {
    return this.s.create(b, this.u(a));
  }
  @Patch(':id') update(
    @Headers('authorization') a: string,
    @Param('id') id: string,
    @Body() b: any,
  ) {
    return this.s.update(id, b, this.u(a));
  }
  @Delete(':id') remove(
    @Headers('authorization') a: string,
    @Param('id') id: string,
  ) {
    return this.s.remove(id, this.u(a));
  }
}
@Controller('admin/campaigns')
@UseGuards(AdminKeyGuard)
export class AdminCampaignsController {
  constructor(private s: CampaignsService) {}
  @Get() list() {
    return this.s.list(null, true);
  }
  @Get('options') opts() {
    return this.s.options();
  }
  @Get(':id') get(@Param('id') id: string) {
    return this.s.get(id, null, true);
  }
  @Post() create(@Body() b: any) {
    return this.s.create(b, b.createdByUserId || b.assignedUserId || null);
  }
  @Patch(':id') update(@Param('id') id: string, @Body() b: any) {
    return this.s.update(id, b, null, true);
  }
  @Delete(':id') remove(@Param('id') id: string) {
    return this.s.remove(id, null, true);
  }
}
