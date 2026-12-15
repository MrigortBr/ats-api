import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ApanhadoDocument } from "./entities/apanhado-document.entity";
import { MulterFile } from "../../common/types/multer-file.type";

export const XLSX_MIMETYPE = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

/** .xlsx é um ZIP: começa com "PK\x03\x04". Confere a extensão e a assinatura, não só o mimetype do cliente. */
export function ehXlsx(nome: string, buffer: Buffer): boolean {
    return /\.xlsx$/i.test(nome)
        && buffer.length > 4
        && buffer[0] === 0x50 && buffer[1] === 0x4b && buffer[2] === 0x03 && buffer[3] === 0x04;
}

export interface ApanhadoMeta {
    id: number; filename: string; mimetype: string; size: number; uploadedBy: string; createdAt: Date;
}

@Injectable()
export class ApanhadoService {
    constructor(
        @InjectRepository(ApanhadoDocument)
        private readonly repo: Repository<ApanhadoDocument>,
    ) {}

    async upload(ufId: number, file: MulterFile | undefined, uploadedBy: string): Promise<ApanhadoMeta> {
        if (!Number.isInteger(ufId) || ufId <= 0) throw new BadRequestException("UF inválida.");
        if (!file) throw new BadRequestException("Envie um arquivo .xlsx.");
        const filename = Buffer.from(file.originalname, "latin1").toString("utf8");
        if (!ehXlsx(filename, file.buffer)) throw new BadRequestException("Envie um arquivo .xlsx.");
        const saved = await this.repo.save(this.repo.create({
            ufId, filename, mimetype: XLSX_MIMETYPE, size: file.size, data: file.buffer, uploadedBy,
        }));
        return this.meta(saved);
    }

    /** Quantos apanhados cada UF tem (só UFs com pelo menos um). Alimenta o filtro da Gestão de Cotas. */
    async resumoPorUf(): Promise<{ ufId: number; total: number }[]> {
        const linhas = await this.repo.createQueryBuilder("a")
            .select("a.uf_id", "ufId")
            .addSelect("COUNT(*)", "total")
            .groupBy("a.uf_id")
            .getRawMany<{ ufId: number | string; total: string }>();
        return linhas.map(l => ({ ufId: Number(l.ufId), total: Number(l.total) }));
    }

    async listByUf(ufId: number): Promise<ApanhadoMeta[]> {
        const docs = await this.repo.find({
            where: { ufId },
            order: { createdAt: "DESC" },
            select: { id: true, ufId: true, filename: true, mimetype: true, size: true, uploadedBy: true, createdAt: true },
        });
        return docs.map(d => this.meta(d));
    }

    async download(id: number): Promise<{ buffer: Buffer; filename: string; mimetype: string }> {
        const doc = await this.repo.findOne({ where: { id } });
        if (!doc) throw new NotFoundException(`Apanhado #${id} não encontrado`);
        return { buffer: doc.data, filename: doc.filename, mimetype: doc.mimetype };
    }

    async delete(id: number): Promise<void> {
        const doc = await this.repo.findOne({ where: { id }, select: { id: true } });
        if (!doc) throw new NotFoundException(`Apanhado #${id} não encontrado`);
        await this.repo.softDelete(id);
    }

    private meta(d: ApanhadoDocument): ApanhadoMeta {
        return { id: d.id, filename: d.filename, mimetype: d.mimetype, size: d.size, uploadedBy: d.uploadedBy, createdAt: d.createdAt };
    }
}
