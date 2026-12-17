import type { Repository } from "typeorm";
import { ComboMonitoramentoContatoService } from "./combo-monitoramento-contato.service";
import type { ComboMonitoramentoContato } from "./entities/combo-monitoramento-contato.entity";

function criar(atual: Partial<ComboMonitoramentoContato> | null) {
    const findOne = jest.fn().mockResolvedValue(atual);
    const create = jest.fn((x: unknown) => x);
    const save = jest.fn(async (x: unknown) => x);
    const service = new ComboMonitoramentoContatoService({ findOne, create, save } as unknown as Repository<ComboMonitoramentoContato>);
    return { service, findOne, save };
}

describe("ComboMonitoramentoContatoService", () => {
    it("cria o retorno pendente, com o CNES de 7 dígitos e o autor", async () => {
        const { service, findOne, save } = criar(null);
        await service.salvar(" 434 ", "cirurgia", { anotacao: "  Ligar de novo  " }, "Ana");
        expect(findOne).toHaveBeenCalledWith({ where: { cnes: "0000434", modalidade: "cirurgia" } });
        expect(save).toHaveBeenCalledWith(expect.objectContaining({
            cnes: "0000434", modalidade: "cirurgia", retorno: "pendente", anotacao: "Ligar de novo", atualizadoPor: "Ana",
        }));
    });

    it("mantém a anotação quando só o retorno vem no corpo", async () => {
        const { service, save } = criar({ id: 1, cnes: "0000434", modalidade: "oftalmo", retorno: "pendente", anotacao: "Falar com o diretor" });
        await service.salvar("0000434", "oftalmo", { retorno: "produzindo" }, "Bia");
        expect(save).toHaveBeenCalledWith(expect.objectContaining({ id: 1, retorno: "produzindo", anotacao: "Falar com o diretor", atualizadoPor: "Bia" }));
    });

    it("apaga a anotação quando ela vem vazia", async () => {
        const { service, save } = criar({ id: 1, cnes: "0000434", modalidade: "oftalmo", retorno: "sem_retorno", anotacao: "antiga" });
        await service.salvar("0000434", "oftalmo", { anotacao: "   " }, "Bia");
        expect(save).toHaveBeenCalledWith(expect.objectContaining({ retorno: "sem_retorno", anotacao: null }));
    });
});
