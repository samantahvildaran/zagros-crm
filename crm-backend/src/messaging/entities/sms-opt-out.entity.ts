import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('sms_opt_outs')
@Index(['userId', 'mobile'], { unique: true })
export class SmsOptOut {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column('uuid') userId: string;
  @Column({ length: 20 }) mobile: string;
  @Column({ length: 30, default: 'customer_request' }) reason: string;
  @CreateDateColumn() createdAt: Date;
}
