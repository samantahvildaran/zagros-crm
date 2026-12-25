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
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import {
  CreateSalesFollowUpDto,
  RegisterSalesFollowUpResultDto,
  UpdateSalesFollowUpDto,
} from './dto/sales-follow-up.dto';
import { SalesFollowUpsService } from './sales-followups.service';

@Controller('sales-followups')
export class SalesFollowUpsController {
  constructor(
    private readonly service: SalesFollowUpsService,
    private readonly jwt: JwtService,
  ) {}

  private userId(authHeader: string): string {
    const token = authHeader?.match(/^Bearer\s+(.+)$/i)?.[1];

    if (!token) {
      throw new UnauthorizedException('توکن ارسال نشده است');
    }

    try {
      const decoded = this.jwt.verify(token, {
        secret: process.env.JWT_SECRET,
      });

      if (!decoded?.sub) {
        throw new Error('missing-sub');
      }

      return String(decoded.sub);
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
  }

  @Get('options')
  options(@Headers('authorization') authHeader: string) {
    return this.service.options(this.userId(authHeader));
  }

  @Get()
  list(@Headers('authorization') authHeader: string, @Query() query: any) {
    return this.service.list(this.userId(authHeader), query);
  }

  @Get(':id')
  get(@Headers('authorization') authHeader: string, @Param('id') id: string) {
    return this.service.get(id, this.userId(authHeader));
  }

  @Post()
  create(
    @Headers('authorization') authHeader: string,
    @Body() body: CreateSalesFollowUpDto,
  ) {
    return this.service.create(body, this.userId(authHeader));
  }

  @Patch(':id')
  update(
    @Headers('authorization') authHeader: string,
    @Param('id') id: string,
    @Body() body: UpdateSalesFollowUpDto,
  ) {
    return this.service.update(id, body, this.userId(authHeader));
  }

  @Post(':id/result')
  registerResult(
    @Headers('authorization') authHeader: string,
    @Param('id') id: string,
    @Body() body: RegisterSalesFollowUpResultDto,
  ) {
    return this.service.registerResult(id, this.userId(authHeader), body);
  }

  @Delete(':id')
  remove(
    @Headers('authorization') authHeader: string,
    @Param('id') id: string,
  ) {
    return this.service.remove(id, this.userId(authHeader));
  }
}
