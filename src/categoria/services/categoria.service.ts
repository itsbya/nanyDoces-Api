import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { Categoria } from "../entities/categoria.entity";
import { CreateCategoriaDto } from "../dto/create-categoria-dto";
import { UpdateCategoriaDto } from "../dto/update-categoria-dto";
import { InjectRepository } from "@nestjs/typeorm";
import { DeleteResult, ILike, Repository } from "typeorm";


@Injectable()
export class CategoriaService {
    constructor(
        @InjectRepository(Categoria)
        private categoriaRepository: Repository<Categoria>
    ){}


    // Bucar TODOS
    async findAll(): Promise<Categoria[]> {
        return await this.categoriaRepository.find();
    }


    // Bucar por ID
    async findById(id: number): Promise<Categoria> {

        const categoria = await this.categoriaRepository.findOne({
            where:{
                id
            }
        });

        if(!categoria)
            throw new HttpException('Produto não encontrado!', HttpStatus.NOT_FOUND);

        return categoria;

    }

    // Bucar por TITULO
    async findByTitulo(titulo: string): Promise<Categoria[]> {
        return this.categoriaRepository.find({
            where: {
                nome: ILike(`%${titulo}%`)
            }
        })
    } 


    // CADASTRAR produto
    async create(categoria: CreateCategoriaDto): Promise<Categoria> {
        return await this.categoriaRepository.save(categoria);
    }


    // ATUALIZAR produto
    async update(categoria: UpdateCategoriaDto): Promise<Categoria> {
       await this.findById(categoria.id)

       return await this.categoriaRepository.save(categoria);

    }


    // DELETAR produto
    async delete(id: number): Promise<DeleteResult> {
        await this.findById(id)

        return await this.categoriaRepository.delete(id)
    }


    



}