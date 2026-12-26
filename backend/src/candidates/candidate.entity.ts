import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('candidates')
export class Candidate {
  @PrimaryColumn()
  id!: string;

  @Column()
  name!: string;

  @Column()
  role!: string;

  /** Empty when the recruiter has not written one yet. */
  @Column({ type: 'text' })
  summary!: string;
}
