import {
  BadRequestException,
  Body,
  Controller,
  Headers,
  Post,
  UnauthorizedException,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { InvoiceShareService } from './invoice-share.service';

type UploadedInvoiceFile = {
  buffer: Buffer;
  mimetype: string;
  size: number;
  originalname?: string;
};

@Controller('invoice-shares')
export class InvoiceShareController {
  constructor(
    private readonly invoiceShareService: InvoiceShareService,
    private readonly jwtService: JwtService,
  ) {}

  private userId(authHeader?: string) {
    const token = authHeader?.match(/^Bearer ([^\s]+)$/)?.[1];

    if (!token) {
      throw new UnauthorizedException('توکن نامعتبر است');
    }

    try {
      const decoded: any = this.jwtService.verify(token);

      if (!decoded?.sub) {
        throw new Error('missing sub');
      }

      return String(decoded.sub);
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
  }

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'jpg', maxCount: 1 },
        { name: 'pdf', maxCount: 1 },
      ],
      {
        limits: {
          files: 2,
          fileSize: 15 * 1024 * 1024,
        },
        fileFilter: (_request, file, callback) => {
          const valid =
            (file.fieldname === 'jpg' && file.mimetype === 'image/jpeg') ||
            (file.fieldname === 'pdf' && file.mimetype === 'application/pdf');

          if (!valid) {
            callback(
              new BadRequestException('فرمت فایل پیش‌فاکتور معتبر نیست'),
              false,
            );
            return;
          }

          callback(null, true);
        },
      },
    ),
  )
  create(
    @Headers('authorization')
    authHeader: string,
    @Body() body: any,
    @UploadedFiles()
    files: {
      jpg?: UploadedInvoiceFile[];
      pdf?: UploadedInvoiceFile[];
    },
  ) {
    return this.invoiceShareService.createShare(
      this.userId(authHeader),
      body?.quoteId,
      String(body?.platform || ''),
      files || {},
    );
  }
}
