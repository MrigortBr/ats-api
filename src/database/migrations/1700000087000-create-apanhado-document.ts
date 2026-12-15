import { MigrationInterface, QueryRunner } from "typeorm";

/** Planilhas de apanhado (.xlsx) por UF, separadas de cib_document. */
export class CreateApanhadoDocument1700000087000 implements MigrationInterface {
    async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS "apanhado_document" (
                "id"            SERIAL PRIMARY KEY,
                "uf_id"         INTEGER NOT NULL REFERENCES "uf"("id") ON DELETE CASCADE,
                "filename"      VARCHAR NOT NULL,
                "mimetype"      VARCHAR NOT NULL,
                "size"          INTEGER NOT NULL,
                "data"          BYTEA NOT NULL,
                "uploaded_by"   VARCHAR NOT NULL,
                "created_at"    TIMESTAMPTZ NOT NULL DEFAULT now(),
                "deleted_at"    TIMESTAMPTZ NULL
            )
        `);
        await queryRunner.query(`
            CREATE INDEX IF NOT EXISTS "idx_apanhado_document_uf_id" ON "apanhado_document"("uf_id")
        `);
    }

    async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE IF EXISTS "apanhado_document"`);
    }
}
