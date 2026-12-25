import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { User, UserStatus } from './entities/user.entity';
import { SalesTeam } from './entities/sales-team.entity';

type TeamPayload = {
  name?: unknown;
  managerId?: unknown;
  memberIds?: unknown;
  active?: unknown;
};

@Injectable()
export class SalesTeamsService {
  constructor(
    @InjectRepository(SalesTeam)
    private readonly teams: Repository<SalesTeam>,
    @InjectRepository(User)
    private readonly users: Repository<User>,
  ) {}

  private normalizeName(value: unknown) {
    const name = String(value || '')
      .replace(/\s+/g, ' ')
      .trim();

    if (!name) {
      throw new BadRequestException('نام تیم الزامی است');
    }

    if (name.length > 150) {
      throw new BadRequestException(
        'نام تیم نمی‌تواند بیشتر از ۱۵۰ کاراکتر باشد',
      );
    }

    return name;
  }

  private normalizeManagerId(value: unknown) {
    const id = String(value || '').trim();

    if (!id) {
      throw new BadRequestException('مدیر فروش تیم را انتخاب کنید');
    }

    return id;
  }

  private normalizeMemberIds(value: unknown) {
    if (!Array.isArray(value)) {
      return [];
    }

    return Array.from(
      new Set(value.map((item) => String(item || '').trim()).filter(Boolean)),
    );
  }

  private async assertUniqueName(name: string, excludeId?: number) {
    const existing = await this.teams.findOne({ where: { name } });

    if (existing && existing.id !== excludeId) {
      throw new ConflictException('تیمی با این نام قبلاً ثبت شده است');
    }
  }

  /**
   * کارمند می‌تواند هم‌زمان عضو چند تیم باشد؛
   * بنابراین اینجا فقط موجود بودن کاربران بررسی می‌شود.
   */
  private async validateUsers(managerId: string, memberIds: string[]) {
    const allIds = Array.from(new Set([managerId, ...memberIds]));
    const rows = await this.users.find({
      where: { id: In(allIds) },
    });

    if (rows.length !== allIds.length) {
      throw new BadRequestException('یک یا چند کارمند فروش معتبر نیستند');
    }

    return rows;
  }

  private membershipRows(user: User) {
    const rows = Array.isArray(user.salesTeams) ? user.salesTeams : [];

    return rows
      .filter((team) => team && Number.isInteger(Number(team.id)))
      .map((team) => ({
        id: Number(team.id),
        name: String(team.name || ''),
        active: Boolean(team.active),
        managerId: team.managerId || null,
      }));
  }

  private employeeDto(user: User, managerId?: string | null) {
    const memberships = this.membershipRows(user);
    const primary =
      memberships.find((team) => team.id === user.teamId) || memberships[0];

    return {
      id: user.id,
      firstName: user.firstName,
      familyName: user.familyName,
      fullName:
        `${user.firstName || ''} ${user.familyName || ''}`
          .replace(/\s+/g, ' ')
          .trim() ||
        user.username ||
        user.mobile,
      username: user.username || null,
      mobile: user.mobile,
      jobTitle: user.jobTitle || null,
      status: user.status,
      teamId: user.teamId ?? primary?.id ?? null,
      teamName: user.team?.name || primary?.name || null,
      teamIds: memberships.map((team) => team.id),
      teamNames: memberships.map((team) => team.name),
      teams: memberships,
      isTeamManager: Boolean(managerId && managerId === user.id),
    };
  }

  /**
   * teamId قدیمی را به‌عنوان «تیم اصلی» نگه می‌داریم تا بخش‌های قدیمی پروژه
   * در زمان مهاجرت به مدل چندتیمی از کار نیفتند.
   */
  private async syncLegacyPrimaryTeam(userIds: string[]) {
    const ids = Array.from(new Set(userIds.filter(Boolean)));
    if (!ids.length) return;

    const rows = await this.users.find({
      where: { id: In(ids) },
      relations: {
        salesTeams: true,
      },
    });

    const updates: Array<{ id: string; teamId: number | null }> = [];

    for (const user of rows) {
      const teamIds = (user.salesTeams || []).map((team) => Number(team.id));
      const currentIsValid =
        user.teamId !== null &&
        user.teamId !== undefined &&
        teamIds.includes(Number(user.teamId));

      const nextTeamId = currentIsValid ? user.teamId : (teamIds[0] ?? null);

      if (user.teamId !== nextTeamId) {
        updates.push({
          id: user.id,
          teamId: nextTeamId,
        });
      }
    }

    await Promise.all(
      updates.map((item) =>
        this.users.update(item.id, {
          teamId: item.teamId,
        }),
      ),
    );
  }

  async list() {
    const [teams, users] = await Promise.all([
      this.teams.find({
        relations: {
          members: true,
        },
        order: { name: 'ASC' },
      }),
      this.users.find({
        relations: {
          salesTeams: true,
        },
        order: {
          firstName: 'ASC',
          familyName: 'ASC',
        },
      }),
    ]);

    return {
      data: teams.map((team) => {
        const members = Array.isArray(team.members) ? team.members : [];
        const manager =
          members.find((user) => user.id === team.managerId) ||
          users.find((user) => user.id === team.managerId) ||
          null;

        return {
          id: team.id,
          name: team.name,
          managerId: team.managerId,
          active: team.active,
          createdAt: team.createdAt,
          updatedAt: team.updatedAt,
          memberCount: members.length,
          manager: manager ? this.employeeDto(manager, team.managerId) : null,
          members: members.map((user) =>
            this.employeeDto(user, team.managerId),
          ),
        };
      }),
      users: users.map((user) => this.employeeDto(user)),
    };
  }

  async create(body: TeamPayload) {
    const name = this.normalizeName(body.name);
    const managerId = this.normalizeManagerId(body.managerId);
    const memberIds = this.normalizeMemberIds(body.memberIds);
    const active = body.active === undefined ? true : Boolean(body.active);

    await this.assertUniqueName(name);

    const desiredMemberIds = Array.from(new Set([managerId, ...memberIds]));
    await this.validateUsers(managerId, desiredMemberIds);

    const savedId = await this.teams.manager.transaction(async (manager) => {
      const teamRepo = manager.getRepository(SalesTeam);

      const saved = await teamRepo.save(
        teamRepo.create({
          name,
          managerId,
          active,
        }),
      );

      if (desiredMemberIds.length) {
        await manager
          .createQueryBuilder()
          .relation(SalesTeam, 'members')
          .of(saved.id)
          .add(desiredMemberIds);
      }

      return saved.id;
    });

    await this.syncLegacyPrimaryTeam(desiredMemberIds);

    return {
      success: true,
      data: await this.teams.findOne({
        where: { id: savedId },
        relations: { members: true },
      }),
    };
  }

  async update(id: number, body: TeamPayload) {
    const team = await this.teams.findOne({
      where: { id },
      relations: {
        members: true,
      },
    });

    if (!team) {
      throw new NotFoundException('تیم فروش یافت نشد');
    }

    const name =
      body.name === undefined ? team.name : this.normalizeName(body.name);

    const managerId =
      body.managerId === undefined
        ? team.managerId
        : this.normalizeManagerId(body.managerId);

    if (!managerId) {
      throw new BadRequestException('مدیر فروش تیم را انتخاب کنید');
    }

    await this.assertUniqueName(name, id);

    const currentMemberIds = (team.members || []).map((user) => user.id);

    const requestedMemberIds =
      body.memberIds === undefined
        ? currentMemberIds
        : this.normalizeMemberIds(body.memberIds);

    const desiredMemberIds = Array.from(
      new Set([managerId, ...requestedMemberIds]),
    );

    await this.validateUsers(managerId, desiredMemberIds);

    const toAdd = desiredMemberIds.filter(
      (userId) => !currentMemberIds.includes(userId),
    );
    const toRemove = currentMemberIds.filter(
      (userId) => !desiredMemberIds.includes(userId),
    );

    await this.teams.manager.transaction(async (manager) => {
      const teamRepo = manager.getRepository(SalesTeam);

      team.name = name;
      team.managerId = managerId;

      if (body.active !== undefined) {
        team.active = Boolean(body.active);
      }

      await teamRepo.save(team);

      const relation = manager
        .createQueryBuilder()
        .relation(SalesTeam, 'members')
        .of(id);

      if (toRemove.length) {
        await relation.remove(toRemove);
      }

      if (toAdd.length) {
        await relation.add(toAdd);
      }
    });

    await this.syncLegacyPrimaryTeam([
      ...currentMemberIds,
      ...desiredMemberIds,
    ]);

    return {
      success: true,
      data: await this.teams.findOne({
        where: { id },
        relations: { members: true },
      }),
    };
  }

  async setManagerActive(id: number, active: boolean) {
    const team = await this.teams.findOne({ where: { id } });

    if (!team) {
      throw new NotFoundException('تیم فروش یافت نشد');
    }

    if (!team.managerId) {
      throw new BadRequestException('این تیم مدیر فروش ندارد');
    }

    const manager = await this.users.findOne({
      where: { id: team.managerId },
    });

    if (!manager) {
      throw new NotFoundException('مدیر فروش تیم یافت نشد');
    }

    manager.status = active ? UserStatus.ACTIVE : UserStatus.INACTIVE;

    await this.users.save(manager);

    return {
      success: true,
      data: this.employeeDto(manager, team.managerId),
    };
  }

  async remove(id: number) {
    const team = await this.teams.findOne({
      where: { id },
      relations: {
        members: true,
      },
    });

    if (!team) {
      throw new NotFoundException('تیم فروش یافت نشد');
    }

    if ((team.members || []).length > 0) {
      throw new BadRequestException(
        'برای حذف تیم، ابتدا اعضای آن را از تیم خارج کنید',
      );
    }

    await this.teams.delete(id);

    return { success: true };
  }
}
