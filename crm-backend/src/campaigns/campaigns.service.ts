import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  Definition,
  DefinitionType,
} from '../definitions/entities/definition.entity';
import { User } from '../users/entities/user.entity';
import { CrmCampaign } from './entities/crm-campaign.entity';
@Injectable()
export class CampaignsService {
  constructor(
    @InjectRepository(CrmCampaign) private repo: Repository<CrmCampaign>,
    @InjectRepository(Definition) private defs: Repository<Definition>,
    @InjectRepository(User) private users: Repository<User>,
  ) {}
  private async def(id: any, t: DefinitionType) {
    const d = await this.defs.findOne({ where: { id: String(id || '') } });
    if (!d || d.type !== t)
      throw new BadRequestException('تعریف کمپین معتبر نیست');
    return d.id;
  }
  private async user(id: unknown) {
    const value = String(id || '').trim();
    if (!value) return null;
    if (!(await this.users.exist({ where: { id: value } })))
      throw new BadRequestException('کاربر مسئول معتبر نیست');
    return value;
  }
  private async data(b: any, c?: CrmCampaign) {
    const title = String(b.title ?? c?.title ?? '').trim();
    if (!title) throw new BadRequestException('عنوان الزامی است');
    const start = new Date(b.startAt ?? c?.startAt),
      end = new Date(b.endAt ?? c?.endAt);
    if (isNaN(start.getTime()) || isNaN(end.getTime()) || end < start)
      throw new BadRequestException('بازه زمانی نامعتبر است');
    const budget =
      b.budget === undefined
        ? c?.budget
        : b.budget === '' || b.budget === null
          ? null
          : Number(b.budget);
    if (budget != null && budget < 0)
      throw new BadRequestException('بودجه نامعتبر است');
    return {
      title,
      startAt: start,
      endAt: end,
      budget,
      description: String(b.description ?? c?.description ?? '').trim() || null,
      notes: String(b.notes ?? c?.notes ?? '').trim() || null,
      campaignTypeDefinitionId: await this.def(
        b.campaignTypeDefinitionId ?? c?.campaignTypeDefinitionId,
        'campaign_type',
      ),
      campaignStatusDefinitionId: await this.def(
        b.campaignStatusDefinitionId ?? c?.campaignStatusDefinitionId,
        'campaign_status',
      ),
      targetAudienceDefinitionId: await this.def(
        b.targetAudienceDefinitionId ?? c?.targetAudienceDefinitionId,
        'target_audience',
      ),
      assignedUserId: await this.user(
        b.assignedUserId === undefined
          ? c?.assignedUserId
          : b.assignedUserId || null,
      ),
    };
  }
  list(userId: string | null, admin = false) {
    return this.repo.find({
      where: admin ? {} : { createdByUserId: userId! },
      relations: [
        'campaignType',
        'campaignStatus',
        'targetAudience',
        'assignedUser',
      ],
      order: { createdAt: 'DESC' },
    });
  }
  async get(id: string, userId: string | null, admin = false) {
    const x = await this.repo.findOne({
      where: { id },
      relations: [
        'campaignType',
        'campaignStatus',
        'targetAudience',
        'assignedUser',
      ],
    });
    if (!x || (!admin && x.createdByUserId !== userId))
      throw new NotFoundException();
    return x;
  }
  async create(b: any, userId: string | null) {
    return this.repo.save(
      this.repo.create({ ...(await this.data(b)), createdByUserId: userId }),
    );
  }
  async update(id: string, b: any, userId: string | null, admin = false) {
    const x = await this.get(id, userId, admin);
    Object.assign(x, await this.data(b, x));
    return this.repo.save(x);
  }
  async remove(id: string, u: string | null, a = false) {
    await this.repo.remove(await this.get(id, u, a));
    return { success: true };
  }
  options() {
    return this.defs.find({
      where: { isActive: true },
      order: { sortOrder: 'ASC' },
    });
  }
}
