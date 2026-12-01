import { Controller, Get, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { ModuleGuard } from "../auth/guards/module.guard";
import { RequiresModule } from "../auth/decorators/requires-module.decorator";
import { PainelTransportesService } from "./painel-transportes.service";

/** Resumos do painel de transportes, um por bloco. Exigem o módulo de transportes. */
@UseGuards(JwtAuthGuard, ModuleGuard)
@RequiresModule("transporte")
@Controller("/painel-transportes")
export class PainelTransportesController {
    constructor(private readonly service: PainelTransportesService) {}

    /** Veículos de RTx e TRS (distribuídos e entregues) e as UFs sem CIB. */
    @Get("rtx-trs")
    rtxTrs() {
        return this.service.resumoRtxTrs();
    }

    /** Cota Geral: cota-alvo e entregues. */
    @Get("cota-geral")
    cotaGeral() {
        return this.service.resumoCotaGeral();
    }
}
