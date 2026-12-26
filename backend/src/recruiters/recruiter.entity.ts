import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('recruiters')
export class Recruiter {
  @PrimaryColumn()
  id!: string;

  @Column()
  name!: string;
}
