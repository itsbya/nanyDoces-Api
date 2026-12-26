import { Transform, TransformFnParams } from "class-transformer";
import { IsNotEmpty, IsString, MaxLength } from "class-validator";


export class CreateCategoriaDto {
    @Transform(({ value }: TransformFnParams) =>
        typeof value === 'string' ? value?.trim() : value)
    @MaxLength(100)
    @IsNotEmpty()
    @IsString()
    nome: string;


    @Transform(({ value }: TransformFnParams) =>
        typeof value === 'string' ? value?.trim() : value)
    @MaxLength(255)
    @IsNotEmpty()
    @IsString()
    descricao: string;
}