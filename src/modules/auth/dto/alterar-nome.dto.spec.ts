import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { AlterarNomeDto } from "./alterar-nome.dto";

async function conferir(dados: Record<string, unknown>) {
    const dto = plainToInstance(AlterarNomeDto, dados);
    return { dto, erros: (await validate(dto)).map((e) => e.property) };
}

describe("AlterarNomeDto", () => {
    it("aceita nomes com acento, apostrofo e hifen, limpando os espacos", async () => {
        const { dto, erros } = await conferir({ nome: "  João   Luís ", sobrenome: "D'Ávila-Souza Jr." });
        expect(erros).toEqual([]);
        expect(dto.nome).toBe("João Luís");
    });

    it("recusa vazio, so espacos, marcacao, numeros e texto longo demais", async () => {
        expect((await conferir({ nome: "   ", sobrenome: "" })).erros).toEqual(["nome", "sobrenome"]);
        expect((await conferir({ nome: "<b>Ana</b>", sobrenome: "Silva2" })).erros).toEqual(["nome", "sobrenome"]);
        expect((await conferir({ nome: "a".repeat(61), sobrenome: "Silva" })).erros).toEqual(["nome"]);
    });
});
