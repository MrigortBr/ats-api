import { MigrationInterface, QueryRunner } from "typeorm";

/**
 * Retorno das ligações do monitoramento dos combos cirúrgicos: uma linha por CNES e modalidade.
 * retorno: pendente, produzindo, nao_produzindo ou sem_retorno.
 */
export class CreateComboMonitoramentoContato1700000088000 implements MigrationInterface {
    async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS "combo_monitoramento_contato" (
                "id" SERIAL PRIMARY KEY,
                "cnes" VARCHAR(7) NOT NULL,
                "modalidade" VARCHAR(10) NOT NULL,
                "retorno" VARCHAR(20) NOT NULL DEFAULT 'pendente',
                "anotacao" TEXT NULL,
                "atualizado_por" VARCHAR NOT NULL,
                "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                CONSTRAINT "uq_combo_monitoramento_contato" UNIQUE ("cnes", "modalidade"),
                CONSTRAINT "ck_combo_monitoramento_contato_modalidade" CHECK ("modalidade" IN ('cirurgia','oftalmo')),
                CONSTRAINT "ck_combo_monitoramento_contato_retorno" CHECK ("retorno" IN ('pendente','produzindo','nao_produzindo','sem_retorno'))
            )
        `);
    }

    async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE IF EXISTS "combo_monitoramento_contato"`);
    }
}
