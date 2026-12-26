import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('clients')
export class Client {
  @PrimaryColumn()
  id!: string;

  @Column()
  name!: string;
}
