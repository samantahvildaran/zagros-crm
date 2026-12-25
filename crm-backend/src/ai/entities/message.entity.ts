import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Chat } from './chat.entity';

@Entity('ai_messages')
export class Message {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'text' })
  content: string;

  @Column({ type: 'varchar', length: 20 })
  role: 'user' | 'assistant' | 'system';

  @Column({ type: 'int', default: 0 })
  promptTokens: number;

  @Column({ type: 'int', default: 0 })
  completionTokens: number;

  @Column({ type: 'float', default: 0 })
  cost: number;

  /** هزینه نهایی کسرشده به ریال (صحیح، ceil) */
  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  costToman: number;

  @Column({ type: 'int', default: 0 })
  usdRate: number;

  @Column()
  chatId: string;

  @ManyToOne(() => Chat)
  @JoinColumn({ name: 'chatId' })
  chat: Chat;

  @CreateDateColumn()
  createdAt: Date;
}
