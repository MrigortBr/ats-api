import { Injectable } from "@nestjs/common";
import { HospitalService } from "../hospital/hospital.service";
import { HospitalComboService } from "../hospital/hospital-combo.service";
import { AparelhosDecanService, type CategoriaAparelho } from "../aparelhos-decan/aparelhos-decan.service";

/** Contagem por UF: `n` itens, dos quais `ok` já têm data de entrega. */
export interface ContagemUf { uf: string; n: number; ok: number }

/** Aparelhos DECAN agrupados (categoria, UF, situação, CNES e ano); `quantidade` já soma os aparelhos. */
export interface LinhaDecan {
    categoria: CategoriaAparelho;
    uf: string;
    situacao: string;
    noCnes: boolean | null;
    anoEntrega: number;
    quantidade: number;
    /** [competência AAAAMM, frequência] somada do grupo. */
    producaoMensal: [string, number][];
}

export interface ResumoHospitais { tomo: ContagemUf[]; rnm: ContagemUf[] }
export interface ResumoCombo { estab: ContagemUf[]; equip: ContagemUf[] }
export interface ResumoDecan { linhas: LinhaDecan[]; producaoAte: string | null }

function porUf(itens: { uf: string | null | undefined; ok: boolean }[]): ContagemUf[] {
    const m = new Map<string, ContagemUf>();
    for (const i of itens) {
        if (!i.uf) continue;
        const c = m.get(i.uf) ?? { uf: i.uf, n: 0, ok: 0 };
        c.n += 1;
        if (i.ok) c.ok += 1;
        m.set(i.uf, c);
    }
    return [...m.values()].sort((a, b) => a.uf.localeCompare(b.uf));
}

type ComHospital = { hospital?: { uf?: { uf?: string } | null } | null; deliveryDate?: string | null };
const doHospital = (h: ComHospital) => ({ uf: h.hospital?.uf?.uf, ok: !!h.deliveryDate });

/**
 * Resumos do painel de equipamentos: em vez das listas inteiras de TOMO, RNM, combos e aparelhos DECAN, devolvem só
 * contagens agrupadas. Reaproveitam os mesmos serviços das telas para os números baterem. Cada bloco tem a sua rota,
 * para o painel desenhar cada um assim que o dele chegar.
 */
@Injectable()
export class PainelEquipamentosService {
    constructor(
        private readonly hospitais: HospitalService,
        private readonly combos: HospitalComboService,
        private readonly decan: AparelhosDecanService,
    ) {}

    async resumoHospitais(): Promise<ResumoHospitais> {
        const [tomo, rnm] = await Promise.all([this.hospitais.findAllTomo(), this.hospitais.findAllRnm()]);
        return { tomo: porUf(tomo.map(doHospital)), rnm: porUf(rnm.map(doHospital)) };
    }

    /** Um estabelecimento (ou equipamento) conta uma vez e vale "com data" se qualquer linha tiver data de entrega. */
    async resumoCombo(companyId?: number | null): Promise<ResumoCombo> {
        const combo = await this.combos.findAllCombo(companyId);
        const estab = new Map<string, { uf: string | null; ok: boolean }>();
        const equip = new Map<string, { uf: string | null; ok: boolean }>();
        for (const h of combo) {
            const uf = h.uf ?? h.hospital?.uf?.uf ?? null;
            const comData = !!h.deliveryDate;
            const kEstab = String(h.hospital?.id ?? h.cnes ?? h.estabKey ?? h.id);
            const kEquip = h.equipKey ?? String(h.id);
            const e = estab.get(kEstab) ?? { uf, ok: false };
            e.ok = e.ok || comData;
            estab.set(kEstab, e);
            const q = equip.get(kEquip) ?? { uf, ok: false };
            q.ok = q.ok || comData;
            equip.set(kEquip, q);
        }
        return { estab: porUf([...estab.values()]), equip: porUf([...equip.values()]) };
    }

    async resumoDecan(): Promise<ResumoDecan> {
        const dados = await this.decan.listar();
        const grupos = new Map<string, Omit<LinhaDecan, "producaoMensal"> & { mes: Map<string, number> }>();
        for (const l of dados.rows) {
            const chave = [l.categoria, l.uf, l.situacao, l.noCnes, l.anoEntrega].join("|");
            const g = grupos.get(chave) ?? {
                categoria: l.categoria, uf: l.uf, situacao: l.situacao, noCnes: l.noCnes, anoEntrega: l.anoEntrega,
                quantidade: 0, mes: new Map<string, number>(),
            };
            g.quantidade += l.quantidade || 1;
            for (const [comp, freq] of l.producaoMensal) g.mes.set(comp, (g.mes.get(comp) ?? 0) + freq);
            grupos.set(chave, g);
        }
        const linhas: LinhaDecan[] = [...grupos.values()].map(({ mes, ...g }) => ({
            ...g,
            producaoMensal: [...mes].sort(([a], [b]) => a.localeCompare(b)),
        }));
        return { linhas, producaoAte: dados.producaoAte };
    }
}
