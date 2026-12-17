import { IsIn, IsOptional, IsString, MaxLength } from "class-validator";
import { RETORNOS_CONTATO, type RetornoContato } from "../entities/combo-monitoramento-contato.entity";

export class SalvarComboMonitoramentoContatoDto {
    @IsOptional()
    @IsIn(RETORNOS_CONTATO)
    retorno?: RetornoContato;

    @IsOptional()
    @IsString()
    @MaxLength(2000)
    anotacao?: string;
}
