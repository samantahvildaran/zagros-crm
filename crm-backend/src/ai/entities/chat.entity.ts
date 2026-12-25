import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('ai_chats')
export class Chat {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 255, default: 'چت جدید' })
  title: string;

  @Column({ type: 'text', nullable: true })
  model: string;

  @Column({ type: 'float', default: 0 })
  totalTokens: number;

  @Column({ type: 'float', default: 0 })
  totalCost: number;

  @Column()
  userId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
