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
import { TasksService } from './tasks.service';
import {
  AdminCreateTaskDto,
  CreateTaskDto,
  ReassignTaskDto,
  UpdateTaskDto,
} from './dto/task.dto';
import type { TaskListQuery } from './dto/task.dto';
@Controller('tasks')
export class TasksController {
  constructor(
    private s: TasksService,
    private jwt: JwtService,
  ) {}
  private u(a: string) {
    const token = a?.replace(/^Bearer\s+/i, '');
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
  @Get() list(@Headers('authorization') a: string, @Query() q: TaskListQuery) {
    return this.s.list(this.u(a), q);
  }
  @Get('options') options(@Headers('authorization') a: string) {
    return this.s.options(this.u(a));
  }
  @Get(':id') get(
    @Headers('authorization') a: string,
    @Param('id') id: string,
  ) {
    return this.s.get(id, this.u(a));
  }
  @Post() create(
    @Headers('authorization') a: string,
    @Body() b: CreateTaskDto,
  ) {
    const u = this.u(a);
    return this.s.create(b, u);
  }
  @Patch(':id') update(
    @Headers('authorization') a: string,
    @Param('id') id: string,
    @Body() b: UpdateTaskDto,
  ) {
    return this.s.update(id, b, this.u(a));
  }
  @Post(':id/complete') complete(
    @Headers('authorization') a: string,
    @Param('id') id: string,
  ) {
    return this.s.complete(id, this.u(a));
  }
  @Post(':id/reassign') reassign(
    @Headers('authorization') a: string,
    @Param('id') id: string,
    @Body() body: ReassignTaskDto,
  ) {
    return this.s.reassign(id, this.u(a), body.assignedUserId);
  }
  @Post(':id/restore') restore(
    @Headers('authorization') a: string,
    @Param('id') id: string,
  ) {
    return this.s.restore(id, this.u(a));
  }
  @Delete(':id') remove(
    @Headers('authorization') a: string,
    @Param('id') id: string,
  ) {
    return this.s.remove(id, this.u(a));
  }
}
@Controller('admin/tasks')
@UseGuards(AdminKeyGuard)
export class AdminTasksController {
  constructor(private s: TasksService) {}
  @Get() list(@Query() q: TaskListQuery) {
    return this.s.list(null, q, true);
  }
  @Get('options') options() {
    return this.s.options(null, true);
  }
  @Get(':id') get(@Param('id') id: string) {
    return this.s.get(id, null, true);
  }
  @Post() create(@Body() b: AdminCreateTaskDto) {
    const creatorId = b.createdByUserId || b.assignedUserId;
    if (!creatorId)
      throw new UnauthorizedException('ایجادکننده وظیفه مشخص نشده است');
    return this.s.create(b, creatorId, true);
  }
  @Patch(':id') update(@Param('id') id: string, @Body() b: UpdateTaskDto) {
    return this.s.update(id, b, null, true);
  }
  @Delete(':id') remove(@Param('id') id: string) {
    return this.s.remove(id, null, true);
  }
}
