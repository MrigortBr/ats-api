import { Module } from "@nestjs/common";
import { UfModule } from "../uf/uf.module";
import { TransportRtxModule } from "../transport-rtx/transport-rtx.module";
import { TransportTrsModule } from "../transport-trs/transport-trs.module";
import { GeneralQuotaModule } from "../general-quota/general-quota.module";
import { DeliveredRtxTrsModule } from "../delivered-rtx-trs/delivered-rtx-trs.module";
import { DeliveredGeneralQuotaModule } from "../delivered-general-quota/delivered-general-quota.module";
import { PainelTransportesController } from "./painel-transportes.controller";
import { PainelTransportesService } from "./painel-transportes.service";

@Module({
    imports: [UfModule, TransportRtxModule, TransportTrsModule, GeneralQuotaModule, DeliveredRtxTrsModule, DeliveredGeneralQuotaModule],
    controllers: [PainelTransportesController],
    providers: [PainelTransportesService],
})
export class PainelTransportesModule {}
