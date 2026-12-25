import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { createHash, randomInt } from 'crypto';
import { LotteryDraw } from './entities/lottery-draw.entity';
@Injectable()
export class LotteryService {
  constructor(
    @InjectRepository(LotteryDraw)
    private readonly repo: Repository<LotteryDraw>,
  ) {}
  list(userId: string) {
    return this.repo.find({ where: { userId }, order: { createdAt: 'DESC' } });
  }
  async draw(userId: string, body: any) {
    const participants = Array.isArray(body?.participants)
      ? body.participants.filter((p: any) => p?.id && (p.name || p.phone))
      : [];
    const prizeList = Array.isArray(body?.prizes) ? body.prizes : [];
    const prizes = Math.max(
      1,
      Math.min(
        Number(body?.prizesCount || prizeList.length || 1),
        participants.length,
      ),
    );
    if (!participants.length)
      throw new BadRequestException('شرکت‌کننده‌ای وجود ندارد');
    const pool = [...participants];
    const winners: any[] = [];
    for (let i = 0; i < prizes; i++) {
      const index = randomInt(pool.length);
      winners.push({
        ...pool.splice(index, 1)[0],
        prizeIndex: i + 1,
        prize: prizeList[i] || null,
      });
    }
    const snapshot = JSON.stringify({
      participants,
      prizes: prizeList,
      winners,
      userId,
      nonce: randomInt(0x7fffffff),
    });
    const auditHash = createHash('sha256').update(snapshot).digest('hex');
    return this.repo.save(
      this.repo.create({
        userId,
        participants: [...participants],
        winners,
        auditHash,
      }),
    );
  }
}
