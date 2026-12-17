import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Reflector } from "@nestjs/core";
import { ComboMonitoramentoContato } from "./entities/combo-monitoramento-contato.entity";
import { ComboMonitoramentoContatoService } from "./combo-monitoramento-contato.service";
import { ComboMonitoramentoContatoController } from "./combo-monitoramento-contato.controller";

@Module({
    imports: [TypeOrmModule.forFeature([ComboMonitoramentoContato])],
    controllers: [ComboMonitoramentoContatoController],
    providers: [ComboMonitoramentoContatoService, Reflector],
})
export class ComboMonitoramentoContatoModule {}
