import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Equal, Repository } from 'typeorm';
import { ModelosVehiculos } from 'src/modelos-vehiculos/entities/modelo-vehiculo.entity';
import { CrearModeloDto } from 'src/modelos-vehiculos/dto/crear-modelo.dto';
import { ActualizarModeloDto } from 'src/modelos-vehiculos/dto/actualizar-modelo.dto';
import { PaginacionDto } from 'src/common/dto/paginacion.dto';

@Injectable()
export class ModelosVehiculosService {

    constructor(@InjectRepository(ModelosVehiculos) private readonly modeloRepositorio: Repository<ModelosVehiculos>,) { }

    async crearModelo(crearModeloDto: CrearModeloDto): Promise<ModelosVehiculos> {
        await this.verificarModelosDisponible(crearModeloDto.nombre);

        const nuevoModelo = this.modeloRepositorio.create({
            nombre: crearModeloDto.nombre,
        });

        await this.modeloRepositorio.save(nuevoModelo);

        return nuevoModelo;
    }

    async buscarTodosLosModelos(paginacionDto: PaginacionDto): Promise<{ data: ModelosVehiculos[], total: number }> {
        const [modelos, total] = await this.modeloRepositorio.findAndCount({
            skip: (paginacionDto.page - 1) * paginacionDto.limit,
            take: paginacionDto.limit,
        });

        return { data: modelos, total };
    }

    async buscarUnModelo(id: number): Promise<ModelosVehiculos> {
        const modelo = await this.modeloRepositorio.findOne({
            where: { id: Equal(id) },
        });

        if (modelo === null || modelo === undefined) {
            throw new NotFoundException(`El modelo con el id ${id} no existe`);
        }

        return modelo;
    }

    async actualizarModelo(id: number, actualizarModeloDto: ActualizarModeloDto): Promise<ActualizarModeloDto> {
        if (actualizarModeloDto.nombre !== undefined && actualizarModeloDto.nombre !== '') {
            await this.verificarModelosDisponible(actualizarModeloDto.nombre);
        }

        const resultado = await this.modeloRepositorio.update({ id }, actualizarModeloDto);

        if (resultado.affected === 0) {
            throw new NotFoundException(`El modelo con el id ${id} no exite`);
        }

        return actualizarModeloDto
    }

    async eliminarModelo(id: number): Promise<ModelosVehiculos> {
        const modelo = await this.buscarUnModelo(id);
        await this.modeloRepositorio.softDelete(modelo.id);
        return modelo;
    }

    async verificarModelosDisponible(nombre: string): Promise<void> {
        const modeloExiste = await this.modeloRepositorio.findOne({
            where: { nombre: Equal(nombre) },
        });

        if (modeloExiste !== null && modeloExiste !== undefined) {
            throw new ConflictException(`Ya existe un modelo con el nombre ${nombre}`);
        }
    }
}