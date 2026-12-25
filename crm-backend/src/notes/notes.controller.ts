import {
  Body,
  BadRequestException,
  Controller,
  Delete,
  Get,
  Headers,
  Param,
  Patch,
  Post,
  Query,
  UnauthorizedException,
  UploadedFile,
  UseInterceptors,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import { JwtService } from '@nestjs/jwt';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { mkdirSync } from 'fs';
import { extname, join } from 'path';
import { NotesService } from './notes.service';
import { CreateNoteDto, UpdateNoteDto } from './dto/note.dto';
import { validateUploadedFiles } from '../common/utils/upload-security.util';
const noteImageDir = join(process.cwd(), 'storage', 'notes');
mkdirSync(noteImageDir, { recursive: true });
@Controller('notes')
export class NotesController {
  constructor(
    private readonly notes: NotesService,
    private readonly jwt: JwtService,
  ) {}
  private user(authorization?: string) {
    const token = authorization?.replace(/^Bearer\s+/i, '');
    try {
      if (!token) throw new UnauthorizedException('توکن ارسال نشده است');
      const payload = this.jwt.verify<{ sub?: string }>(token, {
        secret: process.env.JWT_SECRET,
      });
      if (!payload.sub) throw new UnauthorizedException('توکن نامعتبر است');
      return payload.sub;
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
  }
  @Get() list(
    @Headers('authorization') authorization: string,
    @Query('scope') scope?: string,
    @Query('search') search?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('tags') tags?: string,
  ) {
    return this.notes.list(
      this.user(authorization),
      scope,
      search,
      page,
      limit,
      tags,
    );
  }
  @Post() create(
    @Headers('authorization') authorization: string,
    @Body() body: CreateNoteDto,
  ) {
    return this.notes.create(this.user(authorization), body);
  }
  @Patch(':id') update(
    @Headers('authorization') authorization: string,
    @Param('id') id: string,
    @Body() body: UpdateNoteDto,
  ) {
    return this.notes.update(id, this.user(authorization), body);
  }
  @Post(':id/archive') archive(
    @Headers('authorization') authorization: string,
    @Param('id') id: string,
    @Body('archived') archived: boolean,
  ) {
    return this.notes.archive(id, this.user(authorization), Boolean(archived));
  }
  @Post(':id/restore') restore(
    @Headers('authorization') authorization: string,
    @Param('id') id: string,
  ) {
    return this.notes.restore(id, this.user(authorization));
  }
  @Post(':id/image')
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: noteImageDir,
        filename: (_request, file, callback) =>
          callback(
            null,
            `${crypto.randomUUID()}${extname(file.originalname).toLowerCase()}`,
          ),
      }),
      limits: {
        fileSize: Number(process.env.NOTE_MAX_IMAGE_BYTES || 5 * 1024 * 1024),
      },
      fileFilter: (_request, file, callback) =>
        callback(
          null,
          ['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype),
        ),
    }),
  )
  async uploadImage(
    @Headers('authorization') authorization: string,
    @Param('id') id: string,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    if (!file) throw new BadRequestException('تصویر معتبر نیست');
    await validateUploadedFiles([file]);
    return this.notes.setImage(
      id,
      this.user(authorization),
      `notes/${file.filename}`,
    );
  }
  @Get(':id/image') async downloadImage(
    @Headers('authorization') authorization: string,
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    const image = await this.notes.image(id, this.user(authorization));
    response.setHeader('Content-Type', image.mimeType);
    response.setHeader('Content-Disposition', 'inline');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    return response.sendFile(image.absolutePath);
  }
  @Delete(':id') remove(
    @Headers('authorization') authorization: string,
    @Param('id') id: string,
  ) {
    return this.notes.remove(id, this.user(authorization));
  }
}
