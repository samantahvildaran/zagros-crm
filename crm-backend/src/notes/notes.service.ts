import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserNote } from './entities/note.entity';
import { pagination } from '../common/utils/pagination.util';
import { resolve, sep, extname } from 'path';
import { AuditService } from '../audit/audit.service';
import { CreateNoteDto, UpdateNoteDto } from './dto/note.dto';

@Injectable()
export class NotesService {
  constructor(
    @InjectRepository(UserNote) private readonly notes: Repository<UserNote>,
    private readonly audit: AuditService,
  ) {}
  private text(value: unknown, required = false) {
    const result =
      typeof value === 'string' || typeof value === 'number'
        ? String(value).trim()
        : '';
    if (required && !result)
      throw new BadRequestException('عنوان یادداشت الزامی است');
    return result;
  }
  private tags(value: unknown) {
    if (!Array.isArray(value)) return [];
    return [
      ...new Set(value.map((item) => this.text(item)).filter(Boolean)),
    ].slice(0, 20);
  }
  private checklist(value: unknown) {
    if (!Array.isArray(value)) return [];
    return value.slice(0, 100).map((item, index) => {
      const record =
        item && typeof item === 'object'
          ? (item as Record<string, unknown>)
          : {};
      return {
        id: this.text(record.id) || crypto.randomUUID(),
        text: this.text(record.text, true),
        isDone: Boolean(record.isDone),
        sortOrder: Number.isFinite(record.sortOrder)
          ? Number(record.sortOrder)
          : index,
      };
    });
  }
  async list(
    ownerId: string,
    scope = 'active',
    search = '',
    pageValue?: unknown,
    limitValue?: unknown,
    tagsValue = '',
  ) {
    const qb = this.notes
      .createQueryBuilder('note')
      .where('note."ownerId" = :ownerId', { ownerId })
      .orderBy('note."updatedAt"', 'DESC');
    if (scope === 'archived')
      qb.andWhere('note."archivedAt" IS NOT NULL').andWhere(
        'note."deletedAt" IS NULL',
      );
    else if (scope === 'deleted') qb.andWhere('note."deletedAt" IS NOT NULL');
    else
      qb.andWhere('note."archivedAt" IS NULL').andWhere(
        'note."deletedAt" IS NULL',
      );
    if (search.trim())
      qb.andWhere('(note.title ILIKE :search OR note.body ILIKE :search)', {
        search: `%${search.trim()}%`,
      });
    const tags = tagsValue
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);
    if (tags.length) qb.andWhere('note.tags ?| ARRAY[:...tags]', { tags });
    const { page, limit, skip } = pagination({
      page: pageValue,
      limit: limitValue,
    });
    const [items, total] = await qb.skip(skip).take(limit).getManyAndCount();
    return { items, total, page, limit };
  }
  async get(id: string, ownerId: string) {
    const note = await this.notes.findOne({ where: { id, ownerId } });
    if (!note) throw new NotFoundException('یادداشت یافت نشد');
    return note;
  }
  async create(ownerId: string, body: CreateNoteDto) {
    const saved = await this.notes.save(
      this.notes.create({
        ownerId,
        title: this.text(body.title, true),
        body: this.text(body.body),
        color: this.text(body.color) || 'amber',
        tags: this.tags(body.tags),
        checklist: this.checklist(body.checklist),
        archivedAt: null,
        deletedAt: null,
      }),
    );
    await this.audit.record(ownerId, 'create', 'note', saved.id);
    return saved;
  }
  async update(id: string, ownerId: string, body: UpdateNoteDto) {
    const note = await this.get(id, ownerId);
    if (body.title !== undefined) note.title = this.text(body.title, true);
    if (body.body !== undefined) note.body = this.text(body.body);
    if (body.color !== undefined) note.color = this.text(body.color) || 'amber';
    if (body.tags !== undefined) note.tags = this.tags(body.tags);
    if (body.checklist !== undefined)
      note.checklist = this.checklist(body.checklist);
    const saved = await this.notes.save(note);
    await this.audit.record(ownerId, 'update', 'note', id);
    return saved;
  }
  async archive(id: string, ownerId: string, archived: boolean) {
    const note = await this.get(id, ownerId);
    note.archivedAt = archived ? new Date() : null;
    const saved = await this.notes.save(note);
    await this.audit.record(
      ownerId,
      archived ? 'archive' : 'unarchive',
      'note',
      id,
    );
    return saved;
  }
  async remove(id: string, ownerId: string) {
    const note = await this.get(id, ownerId);
    note.deletedAt = new Date();
    const saved = await this.notes.save(note);
    await this.audit.record(ownerId, 'delete', 'note', id);
    return saved;
  }
  async restore(id: string, ownerId: string) {
    const note = await this.get(id, ownerId);
    note.deletedAt = null;
    const saved = await this.notes.save(note);
    await this.audit.record(ownerId, 'restore', 'note', id);
    return saved;
  }
  async setImage(id: string, ownerId: string, imagePath: string) {
    const note = await this.get(id, ownerId);
    note.imagePath = imagePath;
    const saved = await this.notes.save(note);
    await this.audit.record(ownerId, 'upload_image', 'note', id);
    return saved;
  }
  async image(id: string, ownerId: string) {
    const note = await this.get(id, ownerId);
    if (!note.imagePath) throw new NotFoundException('تصویر یافت نشد');
    const root = resolve(process.cwd(), 'storage', 'notes');
    const absolutePath = resolve(
      root,
      note.imagePath.replace(/^notes[\\/]/, ''),
    );
    if (!absolutePath.startsWith(`${root}${sep}`))
      throw new NotFoundException('تصویر یافت نشد');
    const mimeType = (
      {
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.png': 'image/png',
        '.webp': 'image/webp',
      } as Record<string, string>
    )[extname(absolutePath).toLowerCase()];
    if (!mimeType) throw new NotFoundException('تصویر معتبر نیست');
    return { absolutePath, mimeType };
  }
}
