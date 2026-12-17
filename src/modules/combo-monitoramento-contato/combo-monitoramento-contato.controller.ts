import { Body, Controller, Get, Param, ParseEnumPipe, Put, Req, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { ModuleGuard } from "../auth/guards/module.guard";
import { RequiresModule } from "../auth/decorators/requires-module.decorator";
import type { AuthRequest } from "../../common/types/auth-request.type";
import { ComboMonitoramentoContatoService } from "./combo-monitoramento-contato.service";
import { SalvarComboMonitoramentoContatoDto } from "./dto/salvar-contato.dto";
import { type ModalidadeMonitoramento } from "./entities/combo-monitoramento-contato.entity";

enum Modalidade {
    Cirurgia = "cirurgia",
    Oftalmo = "oftalmo",
}

@UseGuards(JwtAuthGuard, ModuleGuard)
@RequiresModule("combo")
@Controller("/combo-monitoramento-contatos")
export class ComboMonitoramentoContatoController {
    constructor(private readonly service: ComboMonitoramentoContatoService) {}

    @Get()
    todos() {
        return this.service.todos();
    }

    /** O autor vem do usuário autenticado (auditoria). */
    @Put(":cnes/:modalidade")
    salvar(
        @Param("cnes") cnes: string,
        @Param("modalidade", new ParseEnumPipe(Modalidade)) modalidade: ModalidadeMonitoramento,
        @Body() dto: SalvarComboMonitoramentoContatoDto,
        @Req() req: AuthRequest,
    ) {
        const autor = req.user?.name ?? req.user?.email ?? "Usuário";
        return this.service.salvar(cnes, modalidade, dto, String(autor));
    }
}
