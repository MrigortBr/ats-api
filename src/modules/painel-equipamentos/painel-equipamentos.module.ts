import { Module } from "@nestjs/common";
import { HospitalModule } from "../hospital/hospital.module";
import { AparelhosDecanModule } from "../aparelhos-decan/aparelhos-decan.module";
import { PainelEquipamentosController } from "./painel-equipamentos.controller";
import { PainelEquipamentosService } from "./painel-equipamentos.service";

@Module({
    imports: [HospitalModule, AparelhosDecanModule],
    controllers: [PainelEquipamentosController],
    providers: [PainelEquipamentosService],
})
export class PainelEquipamentosModule {}
