import {
  Body,
  Controller,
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
import { ProductRequestsService } from './product-requests.service';

@Controller()
export class ProductRequestsController {
  constructor(
    private s: ProductRequestsService,
    private jwt: JwtService,
  ) {}

  private user(a: string) {
    try {
      const id = this.jwt.verify((a || '').replace(/^Bearer /, ''), {
        secret: process.env.JWT_SECRET,
      })?.sub;
      if (!id) throw 0;
      return String(id);
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
  }

  @Get('product-requests')
  list(@Headers('authorization') a: string, @Query() q: any) {
    return this.s.list(this.user(a), q);
  }

  @Get('product-requests/:id')
  findOne(@Headers('authorization') a: string, @Param('id') id: string) {
    return this.s.findOne(Number(id), this.user(a));
  }

  @Post('product-requests')
  create(@Headers('authorization') a: string, @Body() b: any) {
    return this.s.create(this.user(a), b);
  }

  @Post('product-requests/:id/proforma')
  proforma(
    @Headers('authorization') a: string,
    @Param('id') id: string,
    @Body() b: any,
  ) {
    return this.s.proforma(
      Number(id),
      this.user(a),
      b?.proformaId ? Number(b.proformaId) : undefined,
    );
  }
}

@Controller('admin/product-requests')
@UseGuards(AdminKeyGuard)
export class AdminProductRequestsController {
  constructor(private s: ProductRequestsService) {}

  @Get()
  list(@Query() q: any) {
    return this.s.list(undefined, q);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.s.findOne(Number(id));
  }

  @Patch(':id/approve')
  approve(@Param('id') id: string) {
    return this.s.approve(Number(id));
  }

  @Patch(':id/reject')
  reject(@Param('id') id: string) {
    return this.s.reject(Number(id));
  }

  @Post(':id/proforma')
  proforma(@Param('id') id: string, @Body() b: any) {
    return this.s.proforma(
      Number(id),
      undefined,
      b?.proformaId ? Number(b.proformaId) : undefined,
    );
  }
}
