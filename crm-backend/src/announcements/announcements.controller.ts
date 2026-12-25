import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  Post,
  Query,
  UnauthorizedException,
  UploadedFiles,
  UseInterceptors,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { mkdirSync } from 'fs';
import { validateUploadedFiles } from '../common/utils/upload-security.util';
import { JwtService } from '@nestjs/jwt';
import { AnnouncementsService } from './announcements.service';
import { PublishAnnouncementDto } from './dto/announcement.dto';
const announcementDirectory = join(process.cwd(), 'storage', 'announcements');
mkdirSync(announcementDirectory, { recursive: true });
const announcementFiles = FilesInterceptor(
  'attachments',
  Number(process.env.ANNOUNCEMENT_MAX_FILES || 5),
  {
    storage: diskStorage({
      destination: announcementDirectory,
      filename: (_request, file, callback) =>
        callback(
          null,
          `${crypto.randomUUID()}${extname(file.originalname).toLowerCase()}`,
        ),
    }),
    limits: {
      fileSize: Number(
        process.env.ANNOUNCEMENT_MAX_FILE_BYTES || 10 * 1024 * 1024,
      ),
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
@Controller('announcements')
export class AnnouncementsController {
  constructor(
    private s: AnnouncementsService,
    private jwt: JwtService,
  ) {}
  private u(a?: string) {
    try {
      const payload = this.jwt.verify<{ sub?: string }>(
        a?.replace(/^Bearer\s+/i, '') || '',
        {
          secret: process.env.JWT_SECRET,
        },
      );
      if (!payload.sub) throw new UnauthorizedException('توکن نامعتبر است');
      return payload.sub;
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
  }
  @Get() list(
    @Headers('authorization') a: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.s.list(this.u(a), page, limit);
  }
  @Get('options') options(@Headers('authorization') a: string) {
    return this.s.options(this.u(a));
  }
  @Get('unread-count') unreadCount(@Headers('authorization') a: string) {
    return this.s.unreadCount(this.u(a));
  }
  @Get(':id') get(
    @Headers('authorization') a: string,
    @Param('id') id: string,
  ) {
    return this.s.get(this.u(a), id);
  }
  @Post() publish(
    @Headers('authorization') a: string,
    @Body() b: PublishAnnouncementDto,
  ) {
    return this.s.publish(this.u(a), b);
  }
  @Post(':id/attachments')
  @UseInterceptors(announcementFiles)
  async upload(
    @Headers('authorization') a: string,
    @Param('id') id: string,
    @UploadedFiles() files: Express.Multer.File[] = [],
  ) {
    await validateUploadedFiles(files);
    return this.s.addAttachments(this.u(a), id, files);
  }
  @Get(':id/attachments/:attachmentId') async download(
    @Headers('authorization') a: string,
    @Param('id') id: string,
    @Param('attachmentId') attachmentId: string,
    @Res() response: Response,
  ) {
    const attachment = await this.s.attachment(this.u(a), id, attachmentId);
    response.setHeader('Content-Type', 'application/octet-stream');
    response.setHeader(
      'Content-Disposition',
      `attachment; filename*=UTF-8''${encodeURIComponent(attachment.originalName)}`,
    );
    return response.sendFile(attachment.absolutePath);
  }
}
