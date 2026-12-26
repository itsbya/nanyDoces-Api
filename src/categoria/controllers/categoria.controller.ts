import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { Categoria } from "../entities/categoria.entity";
import { CategoriaService } from "../services/categoria.service";
import { CreateCategoriaDto } from "../dto/create-categoria-dto";
import { UpdateCategoriaDto } from "../dto/update-categoria-dto";

@Controller("/categorias")
export class CategoriaController {
    constructor(private readonly categoriaService: CategoriaService) {}
    

     // Bucar TODOS
        @Get()
        @HttpCode(HttpStatus.OK)
        findAll(): Promise<Categoria[]> {
            return this.categoriaService.findAll();
        }
        
        // Bucar por ID
        @Get('/:id')
        @HttpCode(HttpStatus.OK)
        findById(@Param('id', ParseIntPipe) id: number): Promise<Categoria> {
            return this.categoriaService.findById(id);
        }
    
    
        // Bucar por TITULO
        @Get('titulo/:titulo')
        @HttpCode(HttpStatus.OK)
        findByTitulo(@Param('titulo') titulo: string): Promise<Categoria[]> {
            return this.categoriaService.findByTitulo(titulo);
        }
    
    
        // CADASTAR produto
        @Post()
        @HttpCode(HttpStatus.CREATED)
        create(@Body() categoria: CreateCategoriaDto): Promise<Categoria> {
            return this.categoriaService.create(categoria);
        }
    
    
        // ATUALIAR produto
        @Put()
        @HttpCode(HttpStatus.OK)
        update(@Body() categoria: UpdateCategoriaDto): Promise<Categoria> {
            return this.categoriaService.update(categoria);
        }
    
    
        // DELETE produto
        @Delete("/:id")
        @HttpCode(HttpStatus.NO_CONTENT)
        delete(@Param("id", ParseIntPipe) id: number) {
            return this.categoriaService.delete(id);
        }
    }
