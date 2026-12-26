import { Transform, TransformFnParams } from "class-transformer";
import { IsInt, IsNotEmpty, IsNumber, IsPositive, IsString, MaxLength } from "class-validator";



export class UpdateCategoriaDto {
    @IsInt()
    @IsPositive()
    id: number;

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