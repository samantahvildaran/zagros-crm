import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from './user.entity';

@Entity('sales_teams')
@Index('UQ_sales_teams_name', ['name'], { unique: true })
@Index('IDX_sales_teams_manager_id', ['managerId'])
@Index('IDX_sales_teams_active', ['active'])
export class SalesTeam {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 150 })
  name: string;

  @Column({ type: 'uuid', nullable: true })
  managerId: string | null;

  @Column({ type: 'boolean', default: true })
  active: boolean;

  @ManyToMany(() => User, (user) => user.salesTeams)
  @JoinTable({
    name: 'sales_team_memberships',
    joinColumn: {
      name: 'teamId',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'userId',
      referencedColumnName: 'id',
    },
  })
  members: User[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
