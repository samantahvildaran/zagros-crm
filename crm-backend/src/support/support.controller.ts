import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  ParseIntPipe,
  Post,
  UnauthorizedException,
  UploadedFiles,
  UseInterceptors,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import { JwtService } from '@nestjs/jwt';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { mkdirSync } from 'fs';
import { SupportService } from './support.service';
import { validateUploadedFiles } from '../common/utils/upload-security.util';
import { CreateTicketDto, ReplyTicketDto } from './dto/support.dto';

const ticketUploadDirectory = join(process.cwd(), 'storage', 'tickets');
mkdirSync(ticketUploadDirectory, { recursive: true });
const ticketFiles = FilesInterceptor(
  'attachments[]',
  Number(process.env.TICKET_MAX_FILES || 5),
  {
    storage: diskStorage({
      destination: ticketUploadDirectory,
      filename: (_request, file, callback) =>
        callback(
          null,
          `${crypto.randomUUID()}${extname(file.originalname).toLowerCase()}`,
        ),
    }),
    limits: {
      fileSize: Number(process.env.TICKET_MAX_FILE_BYTES || 10 * 1024 * 1024),
    },
    fileFilter: (_request, file, callback) =>
      callback(
        null,
        [
          'application/pdf',
          'image/jpeg',
          'image/png',
          'image/webp',
          'text/plain',
        ].includes(file.mimetype),
      ),
  },
);

@Controller('tickets')
export class SupportController {
  constructor(
    private readonly service: SupportService,
    private readonly jwt: JwtService,
  ) {}

  private userId(authorization: string) {
    const token = authorization?.replace(/^Bearer\s+/i, '');
    if (!token) throw new UnauthorizedException('توکن ارسال نشده');
    try {
      const payload = this.jwt.verify<{ sub?: string }>(token, {
        secret: process.env.JWT_SECRET,
      });
      if (!payload.sub) throw new UnauthorizedException('توکن نامعتبر است');
      return payload.sub;
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
  }

  @Get()
  list(@Headers('authorization') authorization: string) {
    return this.service.list(this.userId(authorization));
  }

  @Post()
  @UseInterceptors(ticketFiles)
  async create(
    @Headers('authorization') authorization: string,
    @Body() body: CreateTicketDto,
    @UploadedFiles() files: Express.Multer.File[] = [],
  ) {
    await validateUploadedFiles(files);
    return this.service.create(this.userId(authorization), body, files);
  }

  @Get(':id/replies')
  replies(
    @Headers('authorization') authorization: string,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.service.replies(this.userId(authorization), id);
  }

  @Get(':id/attachments/:scope/:index')
  async download(
    @Headers('authorization') authorization: string,
    @Param('id', ParseIntPipe) id: number,
    @Param('scope') scope: string,
    @Param('index', ParseIntPipe) index: number,
    @Res() response: Response,
  ) {
    const attachment = await this.service.attachment(
      this.userId(authorization),
      id,
      scope,
      index,
    );
    response.setHeader('Content-Type', 'application/octet-stream');
    response.setHeader(
      'Content-Disposition',
      `attachment; filename*=UTF-8''${encodeURIComponent(attachment.name)}`,
    );
    return response.sendFile(attachment.absolutePath);
  }

  @Post(':id/replies')
  @UseInterceptors(ticketFiles)
  async reply(
    @Headers('authorization') authorization: string,
    @Param('id', ParseIntPipe) id: number,
    @Body() body: ReplyTicketDto,
    @UploadedFiles() files: Express.Multer.File[] = [],
  ) {
    await validateUploadedFiles(files);
    return this.service.reply(this.userId(authorization), id, body, files);
  }
}
