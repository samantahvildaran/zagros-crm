import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Entity('security_nonces')
@Index(['nonce'])
@Index(['expiresAt'])
export class SecurityNonce {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  nonce: string;

  @Column()
  userId: string;

  @Column()
  expiresAt: Date;

  @CreateDateColumn()
  createdAt: Date;
}
