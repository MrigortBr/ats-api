import { MigrationInterface, QueryRunner } from "typeorm";

/**
 * "Total de combo" da planilha de controle: combos destinados a cada estabelecimento
 * (por contrato e modalidade). Vem repetido em todas as linhas da mesma estab_key e
 * alimenta o monitoramento dos combos.
 */
export class AddTotalComboComboConsult1700000089000 implements MigrationInterface {
    async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "combo_consult" ADD COLUMN IF NOT EXISTS "total_combo" integer NULL`);
    }

    async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "combo_consult" DROP COLUMN IF EXISTS "total_combo"`);
    }
}
