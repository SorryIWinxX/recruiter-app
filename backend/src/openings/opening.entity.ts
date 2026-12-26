import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { Client } from './client.entity';

export type OpeningStatus = 'open' | 'closed';

@Entity('openings')
export class Opening {
  @PrimaryColumn()
  id!: string;

  @Column({ name: 'client_id' })
  clientId!: string;

  @ManyToOne(() => Client)
  @JoinColumn({ name: 'client_id' })
  client!: Client;

  @Column()
  title!: string;

  @Column({ type: 'enum', enum: ['open', 'closed'] })
  status!: OpeningStatus;
}
