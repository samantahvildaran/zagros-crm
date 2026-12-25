import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateTaskDto, ReassignTaskDto } from './task.dto';
describe('task DTO validation', () => {
  it('rejects invalid task input', async () => {
    const dto = plainToInstance(CreateTaskDto, {
      title: '',
      startAt: 'bad',
      priority: 'extreme',
    });
    expect((await validate(dto)).length).toBeGreaterThanOrEqual(3);
  });
  it('accepts a valid reassignment id', async () => {
    const dto = plainToInstance(ReassignTaskDto, {
      assignedUserId: '84da369c-a3d3-4c90-83ad-2a7ee5b3701f',
    });
    expect(await validate(dto)).toHaveLength(0);
  });
});
