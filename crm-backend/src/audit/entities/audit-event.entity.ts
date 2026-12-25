import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('audit_events')
@Index('idx_audit_actor_created', ['actorId', 'createdAt'])
@Index('idx_audit_resource', ['resourceType', 'resourceId', 'createdAt'])
export class AuditEvent {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'uuid', nullable: true }) actorId: string | null;
  @Column({ length: 40 }) action: string;
  @Column({ length: 40 }) resourceType: string;
  @Column({ type: 'uuid', nullable: true }) resourceId: string | null;
  @Column({ type: 'jsonb', default: () => "'{}'" }) metadata: Record<
    string,
    unknown
  >;
  @CreateDateColumn() createdAt: Date;
}
