import { Column, Entity, PrimaryColumn, UpdateDateColumn } from "typeorm";

/**
 * [frequência, valor (R$), parte da frequência que é SIH] de uma competência.
 * Nos grupos 04 e 0405 a frequência soma SIA e SIH e o valor é só o do SIH; o terceiro número falta nos meses antigos.
 */
export type ProducaoMes = [number, number, number?];

/**
 * Produção (SIA/SIH) por estabelecimento do combo, um registro por CNES + (sub)grupo de procedimentos.
 * `meses` é um JSON { "AAAAMM": [frequencia, valor] } — evita uma linha por mês.
 */
@Entity("producao_combo_mensal")
export class ProducaoComboMensal {
    @PrimaryColumn({ type: "varchar", length: 7 })
    cnes!: string;

    /** Grupo/subgrupo de procedimentos SIGTAP (ex.: "0405" = cirurgias oftalmológicas). */
    @PrimaryColumn({ type: "varchar", length: 4 })
    grupo!: string;

    @Column({ type: "jsonb", default: () => "'{}'" })
    meses!: Record<string, ProducaoMes>;

    @UpdateDateColumn({ name: "atualizado_em" })
    atualizadoEm!: Date;
}
