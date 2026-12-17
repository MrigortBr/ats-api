import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ComboMonitoramentoContato, type ModalidadeMonitoramento } from "./entities/combo-monitoramento-contato.entity";
import type { SalvarComboMonitoramentoContatoDto } from "./dto/salvar-contato.dto";

@Injectable()
export class ComboMonitoramentoContatoService {
    constructor(
        @InjectRepository(ComboMonitoramentoContato)
        private readonly repo: Repository<ComboMonitoramentoContato>,
    ) {}

    /** Todos os retornos, para a tela cruzar com a lista de uma vez. */
    todos(): Promise<ComboMonitoramentoContato[]> {
        return this.repo.find({ order: { cnes: "ASC", modalidade: "ASC" } });
    }

    /** Cria ou atualiza o retorno; o que não vier no corpo fica como estava. */
    async salvar(
        cnes: string,
        modalidade: ModalidadeMonitoramento,
        dto: SalvarComboMonitoramentoContatoDto,
        autor: string,
    ): Promise<ComboMonitoramentoContato> {
        const chave = { cnes: cnes.trim().padStart(7, "0"), modalidade };
        const atual = await this.repo.findOne({ where: chave });
        const anotacao = dto.anotacao === undefined ? atual?.anotacao ?? null : dto.anotacao.trim() || null;
        return this.repo.save(this.repo.create({
            ...atual,
            ...chave,
            retorno: dto.retorno ?? atual?.retorno ?? "pendente",
            anotacao,
            atualizadoPor: autor,
        }));
    }
}
