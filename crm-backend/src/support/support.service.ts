import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { mkdir, readFile, rename, writeFile } from 'fs/promises';
import { join, resolve, sep } from 'path';
import { AuditService } from '../audit/audit.service';
import { CreateTicketDto, ReplyTicketDto } from './dto/support.dto';

type Attachment = { name: string; url: string };

type TicketReplyRecord = {
  id: number;
  ticket_id: number;
  sender_type: 'admin' | 'user';
  sender_name: string;
  body: string;
  attachments: Attachment[];
  created_at: string;
};

type TicketRecord = {
  id: number;
  owner_user_id: string;
  title: string;
  customer_name: string;
  customer_email: string;
  tag: string;
  department: string;
  status: string;
  priority: string;
  channel: string;
  opened_at: string;
  short_date: string;
  snippet: string;
  body: string;
  assigned_to: string;
  attachments: Attachment[];
  replies: TicketReplyRecord[];
};

type TicketStore = {
  nextTicketId: number;
  nextReplyId: number;
  tickets: TicketRecord[];
};

@Injectable()
export class SupportService {
  constructor(private readonly audit: AuditService) {}
  private readonly storeDirectory = join(process.cwd(), 'storage');
  private readonly storePath = join(this.storeDirectory, 'tickets.json');

  private async readStore(): Promise<TicketStore> {
    try {
      const content = await readFile(this.storePath, 'utf8');
      const data = JSON.parse(content) as Partial<TicketStore>;
      return {
        nextTicketId: Number(data.nextTicketId) || 1,
        nextReplyId: Number(data.nextReplyId) || 1,
        tickets: Array.isArray(data.tickets) ? data.tickets : [],
      };
    } catch (error: unknown) {
      if (
        error &&
        typeof error === 'object' &&
        'code' in error &&
        error.code === 'ENOENT'
      )
        return { nextTicketId: 1, nextReplyId: 1, tickets: [] };
      throw error;
    }
  }

  private async saveStore(store: TicketStore) {
    await mkdir(this.storeDirectory, { recursive: true });
    const temporaryPath = `${this.storePath}.tmp`;
    await writeFile(temporaryPath, JSON.stringify(store, null, 2), 'utf8');
    await rename(temporaryPath, this.storePath);
  }

  private attachments(files: Express.Multer.File[] = []): Attachment[] {
    return files.map((file) => ({
      name: file.originalname,
      url: file.filename,
    }));
  }

  private summary(body: string) {
    return body.trim().replace(/\s+/g, ' ').slice(0, 180);
  }

  private ticketForUser(store: TicketStore, id: number, userId: string) {
    const ticket = store.tickets.find(
      (item) => item.id === id && item.owner_user_id === userId,
    );
    if (!ticket) throw new NotFoundException('تیکت یافت نشد');
    return ticket;
  }

  async list(userId: string) {
    const store = await this.readStore();
    const tickets = store.tickets
      .filter((ticket) => ticket.owner_user_id === userId)
      .sort((a, b) => b.opened_at.localeCompare(a.opened_at));
    return { success: true, data: tickets, total: tickets.length };
  }

  async create(
    userId: string,
    body: CreateTicketDto,
    files: Express.Multer.File[],
  ) {
    const title = body.title.trim();
    const message = body.body.trim();
    if (!title) throw new BadRequestException('عنوان تیکت الزامی است');
    if (!message) throw new BadRequestException('متن تیکت الزامی است');

    const store = await this.readStore();
    const openedAt = new Date().toISOString();
    const ticket: TicketRecord = {
      id: store.nextTicketId++,
      owner_user_id: userId,
      title,
      customer_name: body.customer_name || 'کاربر CRM',
      customer_email: body.customer_email || '',
      tag: body.tag || 'پرسش عمومی',
      department: body.department || 'عمومی',
      status: 'باز',
      priority: body.priority || 'متوسط',
      channel: 'پنل کاربری',
      opened_at: openedAt,
      short_date: new Date(openedAt).toLocaleDateString('fa-IR'),
      snippet: this.summary(message),
      body: message,
      assigned_to: 'پشتیبانی',
      attachments: this.attachments(files),
      replies: [],
    };
    store.tickets.push(ticket);
    await this.saveStore(store);
    await this.audit.record(userId, 'create', 'ticket', null, {
      ticketId: ticket.id,
      attachmentCount: ticket.attachments.length,
    });
    return { success: true, data: ticket };
  }

  async replies(userId: string, id: number) {
    const store = await this.readStore();
    const ticket = this.ticketForUser(store, id, userId);
    return { success: true, data: ticket.replies };
  }

  async attachment(userId: string, id: number, scope: string, index: number) {
    const store = await this.readStore();
    const ticket = this.ticketForUser(store, id, userId);
    const attachments =
      scope === 'ticket'
        ? ticket.attachments
        : ticket.replies.find((reply) => String(reply.id) === scope)
            ?.attachments;
    const attachment = attachments?.[index];
    if (!attachment) throw new NotFoundException('پیوست یافت نشد');
    const root = resolve(this.storeDirectory, 'tickets');
    const absolutePath = resolve(root, attachment.url);
    if (!absolutePath.startsWith(`${root}${sep}`))
      throw new NotFoundException('پیوست یافت نشد');
    return { name: attachment.name, absolutePath };
  }

  async reply(
    userId: string,
    id: number,
    body: ReplyTicketDto,
    files: Express.Multer.File[],
  ) {
    const message = body.body.trim();
    if (!message) throw new BadRequestException('متن پاسخ الزامی است');
    const store = await this.readStore();
    const ticket = this.ticketForUser(store, id, userId);
    if (ticket.status === 'بسته')
      throw new BadRequestException('این تیکت بسته شده است');
    const reply: TicketReplyRecord = {
      id: store.nextReplyId++,
      ticket_id: ticket.id,
      sender_type: 'user',
      sender_name: body.sender_name || ticket.customer_name || 'کاربر CRM',
      body: message,
      attachments: this.attachments(files),
      created_at: new Date().toISOString(),
    };
    ticket.replies.push(reply);
    ticket.status = 'در حال بررسی';
    await this.saveStore(store);
    await this.audit.record(userId, 'reply', 'ticket', null, {
      ticketId: ticket.id,
      replyId: reply.id,
    });
    return { success: true, data: reply };
  }
}
