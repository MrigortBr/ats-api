import { configDotenv } from "dotenv";
import { Users } from "../modules/auth/entities/user.entity";
import { Company } from "../modules/company/entities/company.entity";
import { Role } from "../modules/role/entities/role.entity";
import { RoleModule as RoleModuleEntity } from "../modules/role/entities/role-module.entity";
import { Uf } from "../modules/uf/entities/uf.entity";
import { TransportRtx } from "../modules/transport-rtx/entities/transport-rtx.entity";
import { TransportTrs } from "../modules/transport-trs/entities/transport-trs.entity";
import { GeneralQuota } from "../modules/general-quota/entities/general-quota.entity";
import { DeliveredRtxTrs } from "../modules/delivered-rtx-trs/entities/delivered-rtx-trs.entity";
import { DeliveredGeneralQuota } from "../modules/delivered-general-quota/entities/delivered-general-quota.entity";
import { TransportValue } from "../modules/transport-value/entities/transport-value.entity";
import { Hospital } from "../modules/hospital/entities/hospital.entity";
import { HospitalTomo } from "../modules/hospital/entities/hospital-tomo.entity";
import { HospitalRnm } from "../modules/hospital/entities/hospital-rnm.entity";
import { ComboConsult } from "../modules/hospital/entities/combo-consult.entity";
import { CibDocument } from "../modules/cib/entities/cib-document.entity";
import { ApanhadoDocument } from "../modules/apanhado/entities/apanhado-document.entity";
import { RnmDocument } from "../modules/rnm-document/entities/rnm-document.entity";
import { UfFluxoComentario } from "../modules/uf/entities/uf-fluxo-comentario.entity";
import { CusteioResponsavel } from "../modules/custeio/entities/custeio-responsavel.entity";
import { CusteioAtendido } from "../modules/custeio/entities/custeio-atendido.entity";
import { CusteioMunicipioRef } from "../modules/custeio/entities/custeio-municipio-ref.entity";
import { CusteioProjecao } from "../modules/custeio/entities/custeio-projecao.entity";
import { CusteioIncentivoProjecao } from "../modules/custeio/entities/custeio-incentivo-projecao.entity";
import { CusteioDistanciaCache } from "../modules/custeio/entities/custeio-distancia-cache.entity";
import { CotaGeralMunicipio } from "../modules/cota-geral-municipio/entities/cota-geral-municipio.entity";
import { EmpresaProblem } from "../modules/empresa/entities/empresa-problem.entity";
import { Document } from "../modules/document/entities/document.entity";
import { TomoDocument } from "../modules/tomo-document/entities/tomo-document.entity";
import { AceleradorObservacao } from "../modules/acelerador-observacao/entities/acelerador-observacao.entity";
import { AceleradorSincronizacao } from "../modules/aceleradores/entities/acelerador-sincronizacao.entity";
import { AceleradorSimdashRegistro } from "../modules/aceleradores/entities/acelerador-simdash-registro.entity";
import { ComboEquipamentoObservacao } from "../modules/combo-equipamento-observacao/entities/combo-equipamento-observacao.entity";
import { ComboEquipamentoObservacaoImagem } from "../modules/combo-equipamento-observacao/entities/combo-equipamento-observacao-imagem.entity";
import { ComboMonitoramentoContato } from "../modules/combo-monitoramento-contato/entities/combo-monitoramento-contato.entity";
import { ComboEstabelecimentoObservacao } from "../modules/combo-estabelecimento-observacao/entities/combo-estabelecimento-observacao.entity";
import { ProducaoComboMensal } from "../modules/combo-producao/entities/producao-combo-mensal.entity";
import { ComboEstabelecimentoObservacaoImagem } from "../modules/combo-estabelecimento-observacao/entities/combo-estabelecimento-observacao-imagem.entity";
import { TomoObservacao } from "../modules/tomo-observacao/entities/tomo-observacao.entity";
import { TomoObservacaoImagem } from "../modules/tomo-observacao/entities/tomo-observacao-imagem.entity";
import { RnmObservacao } from "../modules/rnm-observacao/entities/rnm-observacao.entity";
import { RnmObservacaoImagem } from "../modules/rnm-observacao/entities/rnm-observacao-imagem.entity";
import { EquipamentoConvenioSisconv } from "../modules/equipamento-convenio/entities/equipamento-convenio-sisconv.entity";
import { EquipamentoConvenioSispro } from "../modules/equipamento-convenio/entities/equipamento-convenio-sispro.entity";
import { HospitalTipoAtendimento } from "../modules/hospital/entities/hospital-tipo-atendimento.entity";
import { Sessao } from "../modules/auth/entities/sessao.entity";
import { TermoAceite } from "../modules/termo/entities/termo-aceite.entity";
import { AuditoriaEvento } from "../modules/auditoria/entities/auditoria-evento.entity";
import { AuditoriaAlteracao } from "../modules/auditoria/entities/auditoria-alteracao.entity";
import { EntitySchema } from "typeorm";

configDotenv();

type EntityClass = (abstract new (...args: unknown[]) => object) | EntitySchema;

export const DB_ENTITIES: EntityClass[] = [
    Users, Sessao, Company, Role, RoleModuleEntity,
    Uf, TransportRtx, TransportTrs, GeneralQuota,
    DeliveredRtxTrs, DeliveredGeneralQuota, TransportValue,
    Hospital, HospitalTomo, HospitalRnm, ComboConsult,
    CibDocument, ApanhadoDocument, RnmDocument, CotaGeralMunicipio, CusteioResponsavel, CusteioAtendido, CusteioMunicipioRef, CusteioDistanciaCache, CusteioProjecao, CusteioIncentivoProjecao,
    EmpresaProblem,
    Document,
    TomoDocument,
    UfFluxoComentario,
    AceleradorObservacao,
    AceleradorSincronizacao, AceleradorSimdashRegistro,
    ComboEquipamentoObservacao, ComboEquipamentoObservacaoImagem,
    ComboEstabelecimentoObservacao, ComboEstabelecimentoObservacaoImagem,
    ProducaoComboMensal, ComboMonitoramentoContato,
    TomoObservacao, TomoObservacaoImagem,
    RnmObservacao, RnmObservacaoImagem,
    EquipamentoConvenioSisconv, EquipamentoConvenioSispro,
    // Auditoria (schema "auditoria")
    TermoAceite, AuditoriaEvento, AuditoriaAlteracao,
    HospitalTipoAtendimento,
];

export const DB_BASE_OPTIONS = {
    type: "postgres" as const,
    host:     process.env.DB_HOST,
    port:     Number(process.env.DB_PORT),
    username: String(process.env.DB_USERNAME),
    password: String(process.env.DB_PASSWORD),
    database: process.env.DB_DATABASE,
    schema:   "public",
    entities: DB_ENTITIES,
};
