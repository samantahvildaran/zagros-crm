import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PlaceVoipCallDto } from './dto/voip-connection.dto';
import { VoipService } from './voip.service';

@Controller('voip')
export class VoipController {
  constructor(
    private readonly voipService: VoipService,
    private readonly jwtService: JwtService,
  ) {}

  private extractPanelUserId(authHeader: string): string {
    const token = authHeader?.replace('Bearer ', '')?.trim();
    if (!token) throw new UnauthorizedException('توکن ارسال نشده');

    try {
      const decoded = this.jwtService.verify(token, {
        secret: process.env.JWT_SECRET,
      });

      if (!decoded?.sub) throw new UnauthorizedException('توکن نامعتبر است');
      return String(decoded.sub);
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
  }

  @Get('status')
  status(@Headers('authorization') authHeader: string) {
    return this.voipService.getUserStatus(this.extractPanelUserId(authHeader));
  }

  @Post('call')
  @HttpCode(HttpStatus.OK)
  call(
    @Headers('authorization') authHeader: string,
    @Body() dto: PlaceVoipCallDto,
  ) {
    return this.voipService.placeCall(this.extractPanelUserId(authHeader), dto);
  }
}
