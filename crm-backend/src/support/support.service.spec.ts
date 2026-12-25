import { BadRequestException, NotFoundException } from '@nestjs/common';
import { SupportService } from './support.service';
const ticket = {
  id: 1,
  owner_user_id: 'owner',
  title: 'x',
  customer_name: 'u',
  customer_email: '',
  tag: '',
  department: '',
  status: 'بسته',
  priority: '',
  channel: '',
  opened_at: '',
  short_date: '',
  snippet: '',
  body: '',
  assigned_to: '',
  attachments: [],
  replies: [],
};
const readStore = () =>
  Promise.resolve({
    nextTicketId: 2,
    nextReplyId: 1,
    tickets: [ticket],
  });
describe('SupportService ownership', () => {
  it('does not expose another user ticket', async () => {
    const service = new SupportService({ record: jest.fn() } as never);
    const internal = service as unknown as {
      readStore: typeof readStore;
    };
    internal.readStore = readStore;
    await expect(service.replies('other', 1)).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });
  it('rejects reply after close', async () => {
    const service = new SupportService({ record: jest.fn() } as never);
    const internal = service as unknown as {
      readStore: typeof readStore;
    };
    internal.readStore = readStore;
    await expect(
      service.reply('owner', 1, { body: 'reply' }, []),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});
