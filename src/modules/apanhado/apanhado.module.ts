import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ApanhadoDocument } from "./entities/apanhado-document.entity";
import { ApanhadoService } from "./apanhado.service";
import { ApanhadoController } from "./apanhado.controller";

@Module({
    imports: [TypeOrmModule.forFeature([ApanhadoDocument])],
    providers: [ApanhadoService],
    controllers: [ApanhadoController],
})
export class ApanhadoModule {}
