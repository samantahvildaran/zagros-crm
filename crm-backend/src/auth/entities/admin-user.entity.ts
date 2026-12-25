import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { AdminPermission } from '../../admin/entities/admin-permission.entity';

@Entity('admin_users')
export class AdminUser {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, length: 50 })
  username: string;

  @Column()
  password: string;

  @Column({ length: 100 })
  firstName: string;

  @Column({ length: 100 })
  familyName: string;

  @Column({ type: 'varchar', length: 11, nullable: true, unique: true })
  mobile: string | null;

  @Column({ type: 'varchar', length: 150, nullable: true, unique: true })
  email: string | null;

  @Column({ default: true })
  active: boolean;

  @Column({ type: 'int', nullable: true })
  permissionId: number | null;

  @ManyToOne(() => AdminPermission, {
    nullable: true,
    eager: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'permissionId' })
  permission: AdminPermission | null;

  @Column({ type: 'jsonb', default: () => "'[]'" })
  permissionMenus: string[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
