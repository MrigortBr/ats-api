import {
    Controller, Delete, Get, Param, Post,
    Req, StreamableFile, UploadedFile, UseGuards, UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import type { Request } from "express";
import { ApanhadoService } from "./apanhado.service";
import type { MulterFile } from "../../common/types/multer-file.type";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { ModuleGuard } from "../auth/guards/module.guard";
import { RequiresModule } from "../auth/decorators/requires-module.decorator";

/** Planilhas de apanhado por UF. Mesmo padrão e mesmas permissões do /cib. */
@UseGuards(JwtAuthGuard, ModuleGuard)
@RequiresModule("transporte")
@Controller("/apanhado")
export class ApanhadoController {
    constructor(private readonly service: ApanhadoService) {}

    @Post(":ufId")
    @UseInterceptors(FileInterceptor("file", {
        limits: { fileSize: 20 * 1024 * 1024 }, // 20 MB
    }))
    upload(
        @Param("ufId") ufId: string,
        @UploadedFile() file: MulterFile | undefined,
        @Req() req: Request & { user: { name: string; email: string } },
    ) {
        return this.service.upload(Number(ufId), file, req.user.name ?? req.user.email);
    }

    // Resumo por UF. Sem parâmetro, então não conflita com ":ufId".
    @Get()
    resumo() {
        return this.service.resumoPorUf();
    }

    // "file/:id" antes de ":ufId" para GET /apanhado/file/7 não casar com ufId="file".
    @Get("file/:id")
    async download(@Param("id") id: string): Promise<StreamableFile> {
        const { buffer, filename, mimetype } = await this.service.download(Number(id));
        return new StreamableFile(buffer, {
            type:        mimetype,
            disposition: `attachment; filename="${encodeURIComponent(filename)}"`,
            length:      buffer.length,
        });
    }

    @Get(":ufId")
    listByUf(@Param("ufId") ufId: string) {
        return this.service.listByUf(Number(ufId));
    }

    @Delete(":id")
    async delete(@Param("id") id: string) {
        await this.service.delete(Number(id));
        return { message: "Apanhado removido com sucesso" };
    }
}
