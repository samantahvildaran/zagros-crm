import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('category_repurchase_settings')
@Index('uq_category_repurchase_user_name', ['userId', 'categoryName'], {
  unique: true,
})
@Index('idx_category_repurchase_user', ['userId'])
export class CategoryRepurchaseSetting {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  userId: string;

  @Column({ type: 'varchar', length: 200 })
  categoryName: string;

  @Column({ type: 'int', default: 365 })
  repurchaseDays: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
