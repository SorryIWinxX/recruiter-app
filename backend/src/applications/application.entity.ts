import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Opening } from '../openings/opening.entity';
import { Recruiter } from '../recruiters/recruiter.entity';

export type ApplicationStatus = 'draft' | 'presented' | 'withdrawn';

/**
 * The table also has a generated `active` column behind the unique index that forbids two
 * active applications for one candidate and opening. Only the database uses it.
 */
@Entity('applications')
export class Application {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'candidate_id' })
  candidateId!: string;

  @Column({ name: 'opening_id' })
  openingId!: string;

  @ManyToOne(() => Opening)
  @JoinColumn({ name: 'opening_id' })
  opening!: Opening;

  @Column({ type: 'enum', enum: ['draft', 'presented', 'withdrawn'] })
  status!: ApplicationStatus;

  /** Last recruiter who added, presented or withdrew it. Null for sample data. */
  @Column({ name: 'updated_by', type: 'varchar', nullable: true })
  updatedById!: string | null;

  @ManyToOne(() => Recruiter)
  @JoinColumn({ name: 'updated_by' })
  updatedBy!: Recruiter | null;

  @CreateDateColumn({ name: 'created_at', type: 'datetime', precision: 6 })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime', precision: 6 })
  updatedAt!: Date;
}
