import type { DataSource } from 'typeorm';
import { Application } from '../applications/application.entity';
import { Candidate } from '../candidates/candidate.entity';
import { Client } from '../openings/client.entity';
import { Opening } from '../openings/opening.entity';
import { Recruiter } from '../recruiters/recruiter.entity';
import { sampleData } from './sample-data';

/**
 * Replaces everything with the sample data in one transaction. It locks the candidates first,
 * in the same order as any other write, so a reset cannot deadlock with a recruiter's action.
 *
 * @param dataSource Database to reset.
 *
 * @author Daniel Fernando La Rotta Peña
 * @version 2026-12-25
 * @since 1.0.0
 */
export async function resetSampleData(dataSource: DataSource): Promise<void> {
  await dataSource.transaction('READ COMMITTED', async (manager) => {
    await manager.find(Candidate, { lock: { mode: 'pessimistic_write' } });
    for (const entity of [Application, Candidate, Opening, Client, Recruiter]) {
      await manager.createQueryBuilder().delete().from(entity).execute();
    }
    await manager.insert(Recruiter, [...sampleData.recruiters]);
    await manager.insert(Client, [...sampleData.clients]);
    await manager.insert(Opening, [...sampleData.openings]);
    await manager.insert(Candidate, [...sampleData.candidates]);
    await manager.insert(Application, [...sampleData.applications]);
  });
}
