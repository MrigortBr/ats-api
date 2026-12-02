import { ApiProperty } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsNotEmpty, IsString, Matches, MaxLength } from "class-validator";

/** Tira espacos das pontas e repetidos no meio. */
const limpar = ({ value }: { value: unknown }) =>
    typeof value === "string" ? value.trim().replace(/\s+/g, " ") : value;

/** Letras (com acento), espaco, apostrofo, ponto e hifen: o nome vai para e-mails e historicos. */
const NOME = /^[\p{L}\p{M}' .-]+$/u;

export class AlterarNomeDto {
    @ApiProperty({ example: "Maria" })
    @Transform(limpar)
    @IsString()
    @IsNotEmpty({ message: "Informe o nome" })
    @MaxLength(60, { message: "O nome deve ter no maximo 60 caracteres" })
    @Matches(NOME, { message: "O nome aceita apenas letras, espacos, apostrofo, ponto e hifen" })
    nome!: string;

    @ApiProperty({ example: "da Silva" })
    @Transform(limpar)
    @IsString()
    @IsNotEmpty({ message: "Informe o sobrenome" })
    @MaxLength(60, { message: "O sobrenome deve ter no maximo 60 caracteres" })
    @Matches(NOME, { message: "O sobrenome aceita apenas letras, espacos, apostrofo, ponto e hifen" })
    sobrenome!: string;
}
