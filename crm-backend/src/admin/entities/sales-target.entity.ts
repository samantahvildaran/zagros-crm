import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('sales_targets')
@Index('IDX_sales_targets_deadline', ['deadline'])
@Index('IDX_sales_targets_team_name', ['teamName'])
export class SalesTarget {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 150 })
  teamName: string;

  @Column({ type: 'numeric', precision: 18, scale: 0 })
  targetAmount: number;

  @Column({ type: 'date' })
  deadline: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
