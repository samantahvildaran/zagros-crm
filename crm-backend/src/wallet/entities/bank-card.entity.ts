import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum BankCardStatus {
  PENDING = 'pending',
  VERIFIED = 'verified',
  REJECTED = 'rejected',
}

@Entity('bank_cards')
@Index(['userId'])
export class BankCard {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @Column({ length: 32 })
  bankKey: string;

  @Column({ length: 128 })
  bank: string;

  @Column({ length: 32 })
  cardNumber: string;

  @Column({ nullable: true, length: 32 })
  accountNumber: string;

  @Column({ nullable: true, length: 32 })
  sheba: string;

  @Column({ length: 11 })
  mobile: string;

  @Column({ length: 10 })
  nationalId: string;

  @Column({
    type: 'enum',
    enum: BankCardStatus,
    default: BankCardStatus.PENDING,
  })
  status: BankCardStatus;

  @CreateDateColumn()
  createdAt: Date;
}
