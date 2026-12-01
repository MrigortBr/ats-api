import { Controller, Get, Req, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { ModuleGuard } from "../auth/guards/module.guard";
import { RequiresModule } from "../auth/decorators/requires-module.decorator";
import type { AuthRequest } from "../../common/types/auth-request.type";
import { PainelEquipamentosService } from "./painel-equipamentos.service";

/** Resumos do painel do módulo de equipamentos, um por bloco. Cada rota exige o módulo do seu bloco. */
@UseGuards(JwtAuthGuard, ModuleGuard)
@Controller("/painel-equipamentos")
export class PainelEquipamentosController {
    constructor(private readonly service: PainelEquipamentosService) {}

    /** TOMO e RNM por UF (com e sem data de entrega). */
    @Get("hospitais")
    @RequiresModule("tomo", "rnm")
    hospitais() {
        return this.service.resumoHospitais();
    }

    /** Estabelecimentos e equipamentos de combo por UF. */
    @Get("combo")
    @RequiresModule("combo")
    combo(@Req() req: AuthRequest) {
        return this.service.resumoCombo(req.user?.companyId);
    }

    /** Aparelhos DECAN agrupados, com a produção mensal somada. */
    @Get("decan")
    @RequiresModule("tomo", "rnm")
    decan() {
        return this.service.resumoDecan();
    }
}
