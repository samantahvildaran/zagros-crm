import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Entity('otp_codes')
@Index(['mobile'])
@Index(['mobile', 'purpose', 'used'])
export class OtpCode {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 11 })
  mobile: string;

  @Column({ type: 'varchar', length: 4 })
  code: string;

  /**
   * OTP context/purpose.
   *
   * Keep this comfortably larger than individual workflow keys such as
   * "customer_quote_portal". The DB default also makes legacy/synchronize
   * scenarios safe when existing rows are present.
   */
  @Column({
    type: 'varchar',
    length: 64,
    nullable: false,
    default: 'register',
  })
  purpose: string;

  @Column()
  expiresAt: Date;

  @Column({ default: false })
  used: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
