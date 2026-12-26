import type { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema1766620800000 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE recruiters (
        id VARCHAR(36) PRIMARY KEY,
        name VARCHAR(255) NOT NULL
      )`);
    await queryRunner.query(`
      CREATE TABLE clients (
        id VARCHAR(36) PRIMARY KEY,
        name VARCHAR(255) NOT NULL
      )`);
    await queryRunner.query(`
      CREATE TABLE openings (
        id VARCHAR(36) PRIMARY KEY,
        client_id VARCHAR(36) NOT NULL,
        title VARCHAR(255) NOT NULL,
        status ENUM('open', 'closed') NOT NULL,
        FOREIGN KEY (client_id) REFERENCES clients (id)
      )`);
    // Search ignores case and accents; do not depend on the server's default collation.
    await queryRunner.query(`
      CREATE TABLE candidates (
        id VARCHAR(36) PRIMARY KEY,
        name VARCHAR(255) COLLATE utf8mb4_0900_ai_ci NOT NULL,
        role VARCHAR(255) COLLATE utf8mb4_0900_ai_ci NOT NULL,
        summary TEXT COLLATE utf8mb4_0900_ai_ci NOT NULL
      )`);
    // MySQL has no partial indexes. A unique index ignores NULLs, so `active` is NULL for
    // withdrawn applications: many of those can exist, but only one active.
    await queryRunner.query(`
      CREATE TABLE applications (
        id VARCHAR(36) PRIMARY KEY,
        candidate_id VARCHAR(36) NOT NULL,
        opening_id VARCHAR(36) NOT NULL,
        status ENUM('draft', 'presented', 'withdrawn') NOT NULL,
        active TINYINT GENERATED ALWAYS AS (IF(status = 'withdrawn', NULL, 1)) STORED,
        updated_by VARCHAR(36) NULL,
        created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
        updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
        UNIQUE KEY one_active_application (candidate_id, opening_id, active),
        FOREIGN KEY (candidate_id) REFERENCES candidates (id),
        FOREIGN KEY (opening_id) REFERENCES openings (id),
        FOREIGN KEY (updated_by) REFERENCES recruiters (id)
      )`);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE applications, candidates, openings, clients, recruiters');
  }
}
