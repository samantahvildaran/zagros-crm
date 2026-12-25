import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Headers,
  UnauthorizedException,
  BadRequestException,
  UseInterceptors,
  UploadedFile,
  UseGuards,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdateOwnProfileDto } from './dto/update-own-profile.dto';
import { AdminKeyGuard } from '../admin/admin-key.guard';

// فیلتر فایل‌های مجاز
const imageFileFilter = (req, file, callback) => {
  if (!file.mimetype.match(/\/(jpg|jpeg|png|webp)$/)) {
    return callback(
      new BadRequestException(
        'فقط فایل‌های تصویری JPG، PNG یا WebP مجاز هستند',
      ),
      false,
    );
  }
  callback(null, true);
};

// تنظیمات ذخیره‌سازی
const storage = diskStorage({
  destination: join(__dirname, '..', '..', 'uploads', 'avatars'),
  filename: (req, file, callback) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = extname(file.originalname);
    callback(null, `${uniqueSuffix}${ext}`);
  },
});

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  private extractPanelUserId(authHeader: string): string {
    const token = authHeader?.match(/^Bearer ([^\s]+)$/)?.[1];

    if (!token) {
      throw new UnauthorizedException('توکن نامعتبر است');
    }

    try {
      const decoded = this.jwtService.verify(token);

      if (!decoded?.sub) {
        throw new UnauthorizedException('توکن نامعتبر است');
      }

      return String(decoded.sub);
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
  }

  @Post()
  @UseGuards(AdminKeyGuard)
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  @UseGuards(AdminKeyGuard)
  findAll() {
    return this.usersService.findAll();
  }

  @Get('profile/dashboard-layout')
  async getOwnDashboardLayout(@Headers('authorization') authHeader: string) {
    const userId = this.extractPanelUserId(authHeader);

    return {
      layout: await this.usersService.getDashboardLayout(userId),
    };
  }

  @Patch('profile/dashboard-layout')
  async updateOwnDashboardLayout(
    @Headers('authorization') authHeader: string,
    @Body('layout') layout: unknown,
  ) {
    const userId = this.extractPanelUserId(authHeader);

    return {
      layout: await this.usersService.updateDashboardLayout(userId, layout),
    };
  }

  @Get(':id')
  @UseGuards(AdminKeyGuard)
  findOne(@Param('id') id: string) {
    return this.usersService.findById(id);
  }

  @Patch('profile')
  async updateProfile(
    @Headers('authorization') authHeader: string,
    @Body() updateUserDto: UpdateOwnProfileDto,
  ) {
    const token = authHeader?.match(/^Bearer ([^\s]+)$/)?.[1];
    if (!token) throw new UnauthorizedException('توکن نامعتبر است');

    let decoded: any;
    try {
      decoded = this.jwtService.verify(token);
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }
    if (!decoded?.sub) throw new UnauthorizedException('توکن نامعتبر است');

    const user = await this.usersService.update(decoded.sub, updateUserDto);

    return {
      message: 'پروفایل با موفقیت به‌روزرسانی شد',
      user,
    };
  }

  @Patch('profile/job-title')
  async updateOwnJobTitle(
    @Headers('authorization') authHeader: string,
    @Body('jobTitle') jobTitle: unknown,
  ) {
    const token = authHeader?.match(/^Bearer ([^\s]+)$/)?.[1];
    if (!token) throw new UnauthorizedException('توکن نامعتبر است');

    let decoded: any;
    try {
      decoded = this.jwtService.verify(token);
    } catch {
      throw new UnauthorizedException('توکن نامعتبر است');
    }

    if (!decoded?.sub) {
      throw new UnauthorizedException('توکن نامعتبر است');
    }

    const user = await this.usersService.updateOwnJobTitle(
      decoded.sub,
      jobTitle,
    );

    return {
      message: 'سمت کاربر با موفقیت به‌روزرسانی شد',
      user,
    };
  }

  @Patch(':id')
  @UseGuards(AdminKeyGuard)
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  @UseGuards(AdminKeyGuard)
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }

  // آپلود تصویر پروفایل
  @Post('avatar')
  @UseInterceptors(
    FileInterceptor('avatar', {
      storage,
      fileFilter: imageFileFilter,
      limits: { fileSize: 100 * 1024 }, // 100KB
    }),
  )
  async uploadAvatar(
    @UploadedFile() file: Express.Multer.File,
    @Headers('authorization') authHeader: string,
  ) {
    if (!file) throw new UnauthorizedException('فایلی ارسال نشده');

    const token = authHeader?.match(/^Bearer ([^\s]+)$/)?.[1];
    if (!token) throw new UnauthorizedException('توکن نامعتبر');

    let decoded: any;
    try {
      decoded = this.jwtService.verify(token);
    } catch {
      throw new UnauthorizedException('توکن نامعتبر');
    }
    if (!decoded?.sub) throw new UnauthorizedException('توکن نامعتبر');
    const userId = decoded.sub;

    const avatarPath = `/uploads/avatars/${file.filename}`;

    await this.usersService.update(userId, { avatar: avatarPath });

    return {
      message: 'تصویر پروفایل با موفقیت آپلود شد',
      avatarUrl: avatarPath,
    };
  }
}
