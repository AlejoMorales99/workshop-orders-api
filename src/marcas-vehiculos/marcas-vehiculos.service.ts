import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CrearMarcasVehiculoDto } from './dto/crear-marcas-vehiculo.dto';
import { ActualizarMarcaDto } from './dto/actualizar-marcas-vehiculo.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { MarcasVehiculo } from './entities/marcas-vehiculo.entity';
import { Equal, Repository } from 'typeorm';
import { PaginacionDto } from 'src/common/dto/paginacion.dto';

@Injectable()
export class MarcasVehiculosService {

  constructor(@InjectRepository(MarcasVehiculo) private readonly marcaRepositorio: Repository<MarcasVehiculo>,) { }

  async crearMarca(crearMarcaDto: CrearMarcasVehiculoDto): Promise<MarcasVehiculo> {
    await this.verificarMarcaDisponible(crearMarcaDto.nombre);

    const nuevaMarca = this.marcaRepositorio.create({
      nombre: crearMarcaDto.nombre,
    });

    await this.marcaRepositorio.save(nuevaMarca);

    return nuevaMarca;
  }

  async buscarTodasLasMarcas(paginacionDto: PaginacionDto): Promise<{ data: MarcasVehiculo[], total: number }> {
    const [marcas, total] = await this.marcaRepositorio.findAndCount({
      skip: (paginacionDto.page - 1) * paginacionDto.limit,
      take: paginacionDto.limit,
    });

    return { data: marcas, total };
  }

  async buscarUnaMarca(id: number): Promise<MarcasVehiculo> {
    const marca = await this.marcaRepositorio.findOne({
      where: { id: Equal(id) },
    });

    if (marca === null || marca === undefined) {
      throw new NotFoundException(`La marca con el id ${id} no existe`);
    }

    return marca;
  }

  async actualizarMarca(id: number, actualizarMarcaDto: ActualizarMarcaDto): Promise<ActualizarMarcaDto> {
    if (actualizarMarcaDto.nombre !== undefined && actualizarMarcaDto.nombre !== '') {
      await this.verificarMarcaDisponible(actualizarMarcaDto.nombre);
    }

    const resultado = await this.marcaRepositorio.update({ id }, actualizarMarcaDto);

    if (resultado.affected === 0) {
      throw new NotFoundException(`La marca con el ${id} no existe`);
    }

    return actualizarMarcaDto
  }

  async eliminarMarca(id: number): Promise<MarcasVehiculo> {
    const marca = await this.buscarUnaMarca(id);
    await this.marcaRepositorio.softDelete(marca.id);
    return marca;
  }


  async verificarMarcaDisponible(nombre: string): Promise<void> {
    const marcaExiste = await this.marcaRepositorio.findOne({
      where: { nombre: Equal(nombre) },
    });

    if (marcaExiste !== null && marcaExiste !== undefined) {
      throw new ConflictException(`Ya existe una marca con el nombre ${nombre}`);
    }
  }
}
