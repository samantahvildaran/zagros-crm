import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';

@Entity('ai_daily_suggestions')
@Unique(['userId', 'suggestionDate'])
export class DailySuggestion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  userId: string;

  @Column({ type: 'date' })
  suggestionDate: string;

  @Column({ type: 'jsonb' })
  payload: Record<string, unknown>;

  @Column({ type: 'varchar', length: 40, default: 'daily-sales-v1' })
  promptVersion: string;
  @Column({ type: 'varchar', length: 80, nullable: true }) model: string | null;
  @Column({ type: 'varchar', length: 64, nullable: true }) inputHash:
    string | null;
  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  confidence: number | null;
  @Column({ type: 'jsonb', default: () => "'{}'" }) sourceSummary: Record<
    string,
    unknown
  >;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
