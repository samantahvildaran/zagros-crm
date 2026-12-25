import { NotificationsService } from './notifications.service';
describe('NotificationsService idempotency', () => {
  it('returns existing notification for the same recipient/key', async () => {
    const existing = { id: 'existing', idempotencyKey: 'event:u1' };
    const repo = {
      create: jest.fn((value: unknown) => value),
      findOneBy: jest.fn().mockResolvedValue(existing),
      save: jest.fn(),
    };
    const service = new NotificationsService(repo as never);
    const result = await service.create(['u1', 'u1'], {
      type: 'task',
      title: 'x',
      body: '',
      targetUrl: '/',
      idempotencyKey: 'event',
    });
    expect(result).toEqual([existing]);
    expect(repo.save).not.toHaveBeenCalled();
  });
});
