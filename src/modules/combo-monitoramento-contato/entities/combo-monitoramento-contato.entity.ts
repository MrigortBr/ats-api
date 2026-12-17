import { Column, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

export const MODALIDADES_MONITORAMENTO = ["cirurgia", "oftalmo"] as const;
export type ModalidadeMonitoramento = (typeof MODALIDADES_MONITORAMENTO)[number];

export const RETORNOS_CONTATO = ["pendente", "produzindo", "nao_produzindo", "sem_retorno"] as const;
export type RetornoContato = (typeof RETORNOS_CONTATO)[number];

/**
 * Retorno da ligação para um estabelecimento no monitoramento dos combos cirúrgicos
 * (uma linha por CNES e modalidade, como na tela).
 */
@Entity("combo_monitoramento_contato")
@Index(["cnes", "modalidade"], { unique: true })
export class ComboMonitoramentoContato {
    @PrimaryGeneratedColumn()
    id!: number;

    /** CNES com 7 dígitos. */
    @Column({ type: "varchar", length: 7 })
    cnes!: string;

    @Column({ type: "varchar", length: 10 })
    modalidade!: ModalidadeMonitoramento;

    @Column({ type: "varchar", length: 20, default: "pendente" })
    retorno!: RetornoContato;

    @Column({ type: "text", nullable: true })
    anotacao!: string | null;

    /** Nome/e-mail de quem registrou por último — auditoria. */
    @Column({ name: "atualizado_por", type: "varchar" })
    atualizadoPor!: string;

    @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
    updatedAt!: Date;
}
