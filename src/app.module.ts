import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { ThrottlerModule, ThrottlerGuard } from "@nestjs/throttler";
import { ScheduleModule } from "@nestjs/schedule";
import { AppController } from "./app.controller";
import { DatabaseModule } from "./database/database.module";
import { RedisModule } from "./modules/redis/redis.module";
import { AuthModule } from "./modules/auth/auth.module";
// Entity modules
import { UfModule } from "./modules/uf/uf.module";
import { TransportRtxModule } from "./modules/transport-rtx/transport-rtx.module";
import { TransportTrsModule } from "./modules/transport-trs/transport-trs.module";
import { GeneralQuotaModule } from "./modules/general-quota/general-quota.module";
import { DeliveredRtxTrsModule } from "./modules/delivered-rtx-trs/delivered-rtx-trs.module";
import { DeliveredGeneralQuotaModule } from "./modules/delivered-general-quota/delivered-general-quota.module";
import { TransportValueModule } from "./modules/transport-value/transport-value.module";
// View modules
import { DistribuicaoModule } from "./modules/distribuicao/distribuicao.module";
import { EntregaModule } from "./modules/entrega/entrega.module";
import { CotaGeralModule } from "./modules/cota-geral/cota-geral.module";
import { ConsolidadoModule } from "./modules/consolidado/consolidado.module";
import { HospitalModule } from "./modules/hospital/hospital.module";
import { ComboImportModule } from "./modules/combo-import/combo-import.module";
import { CibModule } from "./modules/cib/cib.module";
import { ApanhadoModule } from "./modules/apanhado/apanhado.module";
import { RnmDocumentModule } from "./modules/rnm-document/rnm-document.module";
import { CusteioModule } from "./modules/custeio/custeio.module";
import { CotaGeralMunicipioModule } from "./modules/cota-geral-municipio/cota-geral-municipio.module";
import { CibMunicipioModule } from "./modules/cib-municipio/cib-municipio.module";
import { CompanyModule } from "./modules/company/company.module";
import { RoleModule } from "./modules/role/role.module";
import { EmpresaModule } from "./modules/empresa/empresa.module";
import { DocumentModule } from "./modules/document/document.module";
import { TomoDocumentModule } from "./modules/tomo-document/tomo-document.module";
import { AceleradorObservacaoModule } from "./modules/acelerador-observacao/acelerador-observacao.module";
import { ComboEquipamentoObservacaoModule } from "./modules/combo-equipamento-observacao/combo-equipamento-observacao.module";
import { ComboProducaoModule } from "./modules/combo-producao/combo-producao.module";
import { ComboMonitoramentoContatoModule } from "./modules/combo-monitoramento-contato/combo-monitoramento-contato.module";
import { ComboEstabelecimentoObservacaoModule } from "./modules/combo-estabelecimento-observacao/combo-estabelecimento-observacao.module";
import { TomoObservacaoModule } from "./modules/tomo-observacao/tomo-observacao.module";
import { RnmObservacaoModule } from "./modules/rnm-observacao/rnm-observacao.module";
import { EquipamentoConvenioModule } from "./modules/equipamento-convenio/equipamento-convenio.module";
import { UsuarioInternoModule } from "./modules/usuario-interno/usuario-interno.module";
import { AceleradoresModule } from "./modules/aceleradores/aceleradores.module";
import { AparelhosDecanModule } from "./modules/aparelhos-decan/aparelhos-decan.module";
import { PainelEquipamentosModule } from "./modules/painel-equipamentos/painel-equipamentos.module";
import { PainelTransportesModule } from "./modules/painel-transportes/painel-transportes.module";

@Module({
    controllers: [AppController],
    providers: [
        { provide: APP_GUARD, useClass: ThrottlerGuard },
    ],
    imports: [
        ThrottlerModule.forRoot([{ name: "global", ttl: 60_000, limit: 300 }]),
        ScheduleModule.forRoot(),
        DatabaseModule,
        RedisModule,
        AuthModule,
        // Entity modules
        UfModule,
        TransportRtxModule,
        TransportTrsModule,
        GeneralQuotaModule,
        DeliveredRtxTrsModule,
        DeliveredGeneralQuotaModule,
        TransportValueModule,
        // View modules
        DistribuicaoModule,
        EntregaModule,
        CotaGeralModule,
        ConsolidadoModule,
        // TOMO/RNM
        HospitalModule,
        ComboImportModule,
        // CIB
        CibModule,
        ApanhadoModule,
        // RNM Documents
        RnmDocumentModule,
        // Cota Geral - Municipios
        CotaGeralMunicipioModule,
        CusteioModule,
        // CIB - Municipios (RTx/TRS pactuados nas deliberacoes de CIB)
        CibMunicipioModule,
        // RBAC / Multi-tenant
        CompanyModule,
        RoleModule,
        // Empresa
        EmpresaModule,
        // Documents (upload/download por módulo)
        DocumentModule,
        TomoDocumentModule,
        // Aceleradores Lineares — observações com auditoria
        AceleradorObservacaoModule,
        // Combo Equipamento — observações com auditoria
        ComboEquipamentoObservacaoModule,
        // Combo Estabelecimento — observações com auditoria
        ComboEstabelecimentoObservacaoModule,
        // Monitoramento dos combos cirúrgicos — retorno das ligações
        ComboMonitoramentoContatoModule,
        // Combo Estabelecimento — produção mensal (SIA/SIH) por CNES
        ComboProducaoModule,
        // TOMO / RNM — observações com auditoria e anexo de imagens
        TomoObservacaoModule,
        RnmObservacaoModule,
        // Convênios de Equipamentos (Cirurgia Robótica, Mamógrafo, PET/CT) — SISCONV/SISPRO, somente leitura
        EquipamentoConvenioModule,
        // Usuários sem empresa (internos ao DECAN/MS) — restrito a admin
        UsuarioInternoModule,
        // Planilha de aceleradores lineares (antes servida sem login pelo frontend)
        AceleradoresModule,
        // Entregas de equipamentos do DECAN + produção do relatório
        AparelhosDecanModule,
        PainelEquipamentosModule,
        PainelTransportesModule,
    ],
})
export class AppModule {}
