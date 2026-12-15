import { ehXlsx } from "./apanhado.service";

describe("ehXlsx", () => {
    const zip = Buffer.from([0x50, 0x4b, 0x03, 0x04, 0x00, 0x00]);

    it("aceita .xlsx com assinatura ZIP", () => {
        expect(ehXlsx("apanhado_rs.xlsx", zip)).toBe(true);
        expect(ehXlsx("APANHADO.XLSX", zip)).toBe(true);
    });

    it("recusa outra extensão", () => {
        expect(ehXlsx("apanhado.pdf", zip)).toBe(false);
        expect(ehXlsx("apanhado.xls", zip)).toBe(false);
    });

    it("recusa .xlsx cujo conteúdo não é ZIP", () => {
        expect(ehXlsx("falso.xlsx", Buffer.from("%PDF-1.7 conteudo"))).toBe(false);
        expect(ehXlsx("vazio.xlsx", Buffer.alloc(0))).toBe(false);
    });
});
