import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';
@Entity('ai_suggestion_decisions')
@Unique(['userId', 'suggestionKey'])
export class AiSuggestionDecision {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'uuid' }) userId: string;
  @Column({ type: 'varchar', length: 200 }) suggestionKey: string;
  @Column({ type: 'varchar', length: 20 }) status: 'accepted' | 'dismissed';
  @Column({ type: 'text', nullable: true }) feedback: string | null;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
