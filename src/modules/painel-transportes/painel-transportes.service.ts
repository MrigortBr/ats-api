import { Injectable } from "@nestjs/common";
import { UfRepository } from "../uf/uf.repository";
import { TransportRtxRepository } from "../transport-rtx/transport-rtx.repository";
import { TransportTrsRepository } from "../transport-trs/transport-trs.repository";
import { GeneralQuotaRepository } from "../general-quota/general-quota.repository";
import { DeliveredRtxTrsRepository } from "../delivered-rtx-trs/delivered-rtx-trs.repository";
import { DeliveredGeneralQuotaRepository } from "../delivered-general-quota/delivered-general-quota.repository";

export interface PorTipo { van: number; ambulancia: number; microonibus: number }

/** RTx e TRS: veículos distribuídos e entregues, mais as UFs que ainda estão sem CIB e sem CIB de fluxo. */
export interface ResumoRtxTrs {
    distribuidos: PorTipo;
    entregues: PorTipo;
    totalUfs: number;
    ufsSemCib: string[];
    ufsSemFluxo: string[];
    /** Uma linha por UF, para a lista que abre ao clicar nos cartões. */
    porUf: { uf: string; nome: string; distribuidos: number; porTipo: PorTipo; entregues: number; cib: boolean; fluxo: boolean }[];
}

/** Cota Geral: cota-alvo (general_quota por UF, com "A Definir") e veículos entregues. */
export interface ResumoCotaGeral {
    cota: PorTipo;
    entregues: PorTipo;
    porUf: { uf: string; nome: string; cota: number; porTipo: PorTipo; entregues: number }[];
}

const soma = <T>(itens: T[], f: (i: T) => number | null | undefined) => itens.reduce((s, i) => s + (f(i) ?? 0), 0);

/**
 * Resumos do painel de transportes. Cada rota busca cada tabela uma única vez e devolve só os totais
 * (as telas antigas chamam cinco rotas que repetem as mesmas consultas por UF).
 */
@Injectable()
export class PainelTransportesService {
    constructor(
        private readonly ufRepo: UfRepository,
        private readonly transportRtxRepo: TransportRtxRepository,
        private readonly transportTrsRepo: TransportTrsRepository,
        private readonly generalQuotaRepo: GeneralQuotaRepository,
        private readonly deliveredRtxTrsRepo: DeliveredRtxTrsRepository,
        private readonly deliveredGeneralQuotaRepo: DeliveredGeneralQuotaRepository,
    ) {}

    async resumoRtxTrs(): Promise<ResumoRtxTrs> {
        const [ufs, rtx, trs, entregues] = await Promise.all([
            this.ufRepo.findAll(),
            this.transportRtxRepo.findAll(),
            this.transportTrsRepo.findAll(),
            this.deliveredRtxTrsRepo.findAll(),
        ]);
        const ordenadas = [...ufs].sort((a, b) => a.uf.localeCompare(b.uf));
        return {
            distribuidos: {
                van: soma(rtx, r => r.van) + soma(trs, t => t.van),
                ambulancia: soma(rtx, r => r.ambulance),
                microonibus: soma(rtx, r => r.minibus) + soma(trs, t => t.microbus),
            },
            entregues: {
                van: soma(entregues, e => e.van),
                ambulancia: soma(entregues, e => e.ambulance),
                microonibus: soma(entregues, e => e.minibus),
            },
            totalUfs: ufs.length,
            ufsSemCib: ordenadas.filter(u => (u.cib ?? "").toLowerCase() !== "sim").map(u => u.uf),
            ufsSemFluxo: ordenadas.filter(u => !u.hasFluxo).map(u => u.uf),
            porUf: ordenadas.map(u => {
                const r = rtx.find(x => x.ufId === u.id);
                const t = trs.find(x => x.ufId === u.id);
                const e = entregues.find(x => x.ufId === u.id);
                return {
                    uf: u.uf,
                    nome: u.state,
                    distribuidos: (r?.van ?? 0) + (r?.ambulance ?? 0) + (r?.minibus ?? 0) + (t?.van ?? 0) + (t?.microbus ?? 0),
                    porTipo: { van: (r?.van ?? 0) + (t?.van ?? 0), ambulancia: r?.ambulance ?? 0, microonibus: (r?.minibus ?? 0) + (t?.microbus ?? 0) },
                    entregues: (e?.van ?? 0) + (e?.ambulance ?? 0) + (e?.minibus ?? 0),
                    cib: (u.cib ?? "").toLowerCase() === "sim",
                    fluxo: !!u.hasFluxo,
                };
            }),
        };
    }

    async resumoCotaGeral(): Promise<ResumoCotaGeral> {
        const [ufs, cota, entregues] = await Promise.all([
            this.ufRepo.findAll(),
            this.generalQuotaRepo.findAll(),
            this.deliveredGeneralQuotaRepo.findAll(),
        ]);
        const porUf = [...ufs].sort((a, b) => a.uf.localeCompare(b.uf)).map(u => {
            const c = cota.find(x => x.ufId === u.id);
            const e = entregues.find(x => x.ufId === u.id);
            return {
                uf: u.uf,
                nome: u.state,
                cota: (c?.van ?? 0) + (c?.ambulance ?? 0) + (c?.microbus ?? 0),
                porTipo: { van: c?.van ?? 0, ambulancia: c?.ambulance ?? 0, microonibus: c?.microbus ?? 0 },
                entregues: (e?.van ?? 0) + (e?.ambulance ?? 0) + (e?.microbus ?? 0),
            };
        });
        return {
            porUf,
            cota: { van: soma(cota, c => c.van), ambulancia: soma(cota, c => c.ambulance), microonibus: soma(cota, c => c.microbus) },
            entregues: { van: soma(entregues, e => e.van), ambulancia: soma(entregues, e => e.ambulance), microonibus: soma(entregues, e => e.microbus) },
        };
    }
}
