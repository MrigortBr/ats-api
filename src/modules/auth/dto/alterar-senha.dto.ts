import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class AlterarSenhaDto {
    @ApiProperty()
    @IsString() @IsNotEmpty() @MaxLength(128)
    senhaAtual!: string;

    /** 72 e o limite do bcrypt (o limite em bytes e conferido no service). */
    @ApiProperty({ minLength: 12, maxLength: 72 })
    @IsString()
    @MinLength(12, { message: "A nova senha deve ter pelo menos 12 caracteres" })
    @MaxLength(72, { message: "A nova senha deve ter no maximo 72 caracteres" })
    novaSenha!: string;
}
