import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  Param,
  Patch,
  Post,
  Query,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AdminKeyGuard } from '../admin/admin-key.guard';
import { LeadsService } from './leads.service';
@Controller()
export class LeadsController {
  constructor(
    private service: LeadsService,
    private jwt: JwtService,
  ) {}
  private user(auth: string) {
    const token = auth?.match(/^Bearer (.+)$/)?.[1];
    try {
      const id = this.jwt.verify(token || '', {
        secret: process.env.JWT_SECRET,
      })?.sub;
      if (!id) throw 0;
      return String(id);
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
  }
  @Get('leads') list(@Headers('authorization') a: string, @Query() q: any) {
    return this.service.list(this.user(a), q);
  }
  @Get('leads/definitions') defs(@Headers('authorization') a: string) {
    this.user(a);
    return this.service.definitionsOptions();
  }
  @Get('leads/:id') get(
    @Headers('authorization') a: string,
    @Param('id') id: string,
  ) {
    return this.service.get(id, this.user(a));
  }
  @Post('leads') create(@Headers('authorization') a: string, @Body() b: any) {
    return this.service.create(b, this.user(a));
  }
  @Patch('leads/:id') update(
    @Headers('authorization') a: string,
    @Param('id') id: string,
    @Body() b: any,
  ) {
    return this.service.update(id, b, this.user(a));
  }
  @Delete('leads/:id') remove(
    @Headers('authorization') a: string,
    @Param('id') id: string,
  ) {
    return this.service.remove(id, this.user(a));
  }
}
@Controller('admin/leads')
@UseGuards(AdminKeyGuard)
export class AdminLeadsController {
  constructor(private service: LeadsService) {}
  @Get('options') options() {
    return this.service.adminOptions();
  }
  @Get() list(@Query() q: any) {
    return this.service.list(null, q, true);
  }
  @Get(':id') get(@Param('id') id: string) {
    return this.service.get(id, null, true);
  }
  @Post() create(@Body() b: any) {
    return this.service.create(b, null, true);
  }
  @Patch(':id') update(@Param('id') id: string, @Body() b: any) {
    return this.service.update(id, b, null, true);
  }
  @Delete(':id') remove(@Param('id') id: string) {
    return this.service.remove(id, null, true);
  }
}
