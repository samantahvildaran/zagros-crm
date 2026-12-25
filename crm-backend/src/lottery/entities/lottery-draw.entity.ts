import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';
@Entity('lottery_draws')
@Index(['userId', 'createdAt'])
export class LotteryDraw {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column('uuid') userId: string;
  @Column({ type: 'jsonb' }) participants: any[];
  @Column({ type: 'jsonb' }) winners: any[];
  @Column({ length: 128 }) auditHash: string;
  @CreateDateColumn() createdAt: Date;
}
