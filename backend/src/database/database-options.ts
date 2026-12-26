import type { DataSourceOptions } from 'typeorm';
import { Application } from '../applications/application.entity';
import { Candidate } from '../candidates/candidate.entity';
import { Client } from '../openings/client.entity';
import { Opening } from '../openings/opening.entity';
import { Recruiter } from '../recruiters/recruiter.entity';
import { InitialSchema1766620800000 } from './1766620800000-initial-schema';

const LOCAL_DATABASE = 'mysql://root:root@localhost:3307/recruiting';

export function databaseOptions(): DataSourceOptions {
  return {
    type: 'mysql',
    url: process.env.DATABASE_URL ?? LOCAL_DATABASE,
    // `ssl` is deprecated in the driver's types, but it is the only name TypeORM passes on.
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    ...(process.env.DATABASE_SSL === 'true' ? { ssl: { rejectUnauthorized: true } } : {}),
    timezone: 'Z',
    entities: [Recruiter, Client, Opening, Candidate, Application],
    migrations: [InitialSchema1766620800000],
    migrationsRun: true,
  };
}
