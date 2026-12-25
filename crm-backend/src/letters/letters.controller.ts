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
import { LettersService } from './letters.service';
import { validateUploadedFiles } from '../common/utils/upload-security.util';
import {
  ReferLetterDto,
  SaveLetterDto,
  UpdateLetterDto,
} from './dto/letter.dto';
const destination = join(process.cwd(), 'storage', 'letters');
mkdirSync(destination, { recursive: true });
const upload = FilesInterceptor(
  'attachments',
  Number(process.env.LETTER_MAX_FILES || 5),
  {
    storage: diskStorage({
      destination,
      filename: (_r, f, cb) =>
        cb(
          null,
          `${crypto.randomUUID()}${extname(f.originalname).toLowerCase()}`,
        ),
    }),
    limits: {
      fileSize: Number(process.env.LETTER_MAX_FILE_BYTES || 10 * 1024 * 1024),
    },
    fileFilter: (_r, f, cb) =>
      cb(
        null,
        [
          'application/pdf',
          'image/jpeg',
          'image/png',
          'image/webp',
          'text/plain',
        ].includes(f.mimetype),
      ),
  },
);
@Controller('letters')
export class LettersController {
  constructor(
    private letters: LettersService,
    private jwt: JwtService,
  ) {}
  private user(a?: string) {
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
    @Query() query: Record<string, string>,
  ) {
    return this.letters.list(this.user(a), query);
  }
  @Get('options') options(@Headers('authorization') a: string) {
    return this.letters.options(this.user(a));
  }
  @Get(':id/attachments/:index') async download(
    @Headers('authorization') a: string,
    @Param('id') id: string,
    @Param('index') index: string,
    @Res() response: Response,
  ) {
    const attachment = await this.letters.attachment(
      id,
      this.user(a),
      Number(index),
    );
    response.setHeader('Content-Type', 'application/octet-stream');
    response.setHeader(
      'Content-Disposition',
      `attachment; filename*=UTF-8''${encodeURIComponent(attachment.name)}`,
    );
    return response.sendFile(attachment.absolutePath);
  }
  @Get(':id') get(
    @Headers('authorization') a: string,
    @Param('id') id: string,
  ) {
    return this.letters.get(id, this.user(a), true);
  }
  @Post() @UseInterceptors(upload) async create(
    @Headers('authorization') a: string,
    @Body() b: SaveLetterDto,
    @UploadedFiles() f: Express.Multer.File[] = [],
  ) {
    await validateUploadedFiles(f);
    return this.letters.create(this.user(a), b, f);
  }
  @Patch(':id') @UseInterceptors(upload) async update(
    @Headers('authorization') a: string,
    @Param('id') id: string,
    @Body() b: UpdateLetterDto,
    @UploadedFiles() f: Express.Multer.File[] = [],
  ) {
    await validateUploadedFiles(f);
    return this.letters.updateDraft(id, this.user(a), b, f);
  }
  @Post(':id/referrals') refer(
    @Headers('authorization') a: string,
    @Param('id') id: string,
    @Body() b: ReferLetterDto,
  ) {
    return this.letters.refer(id, this.user(a), b);
  }
  @Post(':id/archive') archive(
    @Headers('authorization') a: string,
    @Param('id') id: string,
    @Body('archived') archived: boolean,
  ) {
    return this.letters.archive(id, this.user(a), Boolean(archived));
  }
  @Post(':id/star') star(
    @Headers('authorization') a: string,
    @Param('id') id: string,
    @Body('starred') starred: boolean,
  ) {
    return this.letters.star(id, this.user(a), Boolean(starred));
  }
  @Post(':id/restore') restore(
    @Headers('authorization') a: string,
    @Param('id') id: string,
  ) {
    return this.letters.restore(id, this.user(a));
  }
  @Post(':id/read') markRead(
    @Headers('authorization') a: string,
    @Param('id') id: string,
  ) {
    return this.letters.markRead(id, this.user(a));
  }
  @Delete(':id') remove(
    @Headers('authorization') a: string,
    @Param('id') id: string,
  ) {
    return this.letters.removeDraft(id, this.user(a));
  }
}
