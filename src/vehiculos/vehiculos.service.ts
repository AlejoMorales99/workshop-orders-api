import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Equal, Repository } from 'typeorm';
import { Vehiculos } from './entities/vehiculos.entity';
import { CrearVehiculoDto } from './dto/crear-vehiculo.dto';
import { ActualizarVehiculoDto } from './dto/actualizar-vehiculo.dto';
import { PaginacionDto } from 'src/common/dto/paginacion.dto';
import { ClientesService } from 'src/clientes/clientes.service';
import { MarcasVehiculosService } from 'src/marcas-vehiculos/marcas-vehiculos.service';
import { ModelosVehiculosService } from 'src/modelos-vehiculos/modelos-vehiculos.service';
import { VehiculoRespuesta } from './interface/VehiculoRespuesta';
import { esIdValido } from 'src/common/helpers/uuid.helper';

@Injectable()
export class VehiculosService {

  constructor(@InjectRepository(Vehiculos)
  private readonly vehiculoRepositorio: Repository<Vehiculos>,
    private readonly clientesService: ClientesService,
    private readonly marcasService: MarcasVehiculosService,
    private readonly modelosService: ModelosVehiculosService,
  ) { }

  async crearVehiculo(crearVehiculoDto: CrearVehiculoDto): Promise<VehiculoRespuesta> {
    await this.verificarPlacaDisponible(crearVehiculoDto.placa);

    const cliente = await this.clientesService.buscarUnCliente(crearVehiculoDto.clienteId);
    const marca = await this.marcasService.buscarUnaMarca(crearVehiculoDto.marcaId);
    const modelo = await this.modelosService.buscarUnModelo(crearVehiculoDto.modeloId);

    const nuevoVehiculo = this.vehiculoRepositorio.create({
      placa: crearVehiculoDto.placa,
      anio: crearVehiculoDto.anio,
      cliente,
      marca,
      modelo,
    });

    await this.vehiculoRepositorio.save(nuevoVehiculo);

    const vehiculoMapeado = this.mapearRespuesta(nuevoVehiculo);

    return vehiculoMapeado
  }

  async buscarTodosLosVehiculos(paginacionDto: PaginacionDto): Promise<{ data: VehiculoRespuesta[], total: number }> {
    const [vehiculos, total] = await this.vehiculoRepositorio.findAndCount({
      relations: ['cliente', 'marca', 'modelo'],
      skip: (paginacionDto.page - 1) * paginacionDto.limit,
      take: paginacionDto.limit,
    });

    const vehiculosMapeados = vehiculos.map(vehiculo => this.mapearRespuesta(vehiculo));

    return { data: vehiculosMapeados, total };
  }

  async buscarUnVehiculo(id: string): Promise<VehiculoRespuesta> {

    esIdValido(id);

    const vehiculo = await this.vehiculoRepositorio.findOne({
      where: { id: Equal(id) },
      relations: ['cliente', 'marca', 'modelo'],
    });

    if (vehiculo === null || vehiculo === undefined) {
      throw new NotFoundException(`El vehículo con el id ${id} no existe`);
    }

    const vehiculoMapeado = this.mapearRespuesta(vehiculo);

    return vehiculoMapeado;
  }

  async actualizarVehiculo(id: string, actualizarVehiculoDto: ActualizarVehiculoDto): Promise<VehiculoRespuesta> {
    esIdValido(id);

    if (actualizarVehiculoDto.placa !== undefined && actualizarVehiculoDto.placa !== '') {
      await this.verificarPlacaDisponible(actualizarVehiculoDto.placa);
    }

    const vehiculo = await this.buscarEntidadVehiculo(id);

    if (actualizarVehiculoDto.clienteId !== undefined) {
      vehiculo.cliente = await this.clientesService.buscarUnCliente(actualizarVehiculoDto.clienteId);
    }

    if (actualizarVehiculoDto.marcaId !== undefined) {
      vehiculo.marca = await this.marcasService.buscarUnaMarca(actualizarVehiculoDto.marcaId);
    }

    if (actualizarVehiculoDto.modeloId !== undefined) {
      vehiculo.modelo = await this.modelosService.buscarUnModelo(actualizarVehiculoDto.modeloId);
    }

    if (actualizarVehiculoDto.placa !== undefined) {
      vehiculo.placa = actualizarVehiculoDto.placa;
    }

    if (actualizarVehiculoDto.anio !== undefined) {
      vehiculo.anio = actualizarVehiculoDto.anio;
    }

    this.vehiculoRepositorio.save(vehiculo);

    const vehiculoMapeado = this.mapearRespuesta(vehiculo);

    return vehiculoMapeado;

  }

  async eliminarVehiculo(id: string): Promise<VehiculoRespuesta> {
    const vehiculo = await this.buscarUnVehiculo(id);
    await this.vehiculoRepositorio.softDelete(vehiculo.id);
    return vehiculo;
  }

  async verificarPlacaDisponible(placa: string): Promise<void> {
    const vehiculoExiste = await this.vehiculoRepositorio.findOne({
      where: { placa: Equal(placa) },
    });

    if (vehiculoExiste !== null && vehiculoExiste !== undefined) {
      throw new ConflictException(`Ya existe un vehículo con la placa ${placa}`);
    }
  }



  mapearRespuesta(vehiculo: Vehiculos): VehiculoRespuesta {
    return {
      id: vehiculo.id,
      placa: vehiculo.placa,
      anio: vehiculo.anio,
      creadoEn: vehiculo.creadoEn,
      actualizadoEn: vehiculo.actualizadoEn,
      cliente: {
        id: vehiculo.cliente.id,
        nombre: vehiculo.cliente.nombre,
        email: vehiculo.cliente.email,
        telefono: vehiculo.cliente.telefono,
      },
      marca: {
        id: vehiculo.marca.id,
        nombre: vehiculo.marca.nombre,
      },
      modelo: {
        id: vehiculo.modelo.id,
        nombre: vehiculo.modelo.nombre,
      },
    };
  }

  async buscarEntidadVehiculo(id: string): Promise<Vehiculos> {
    esIdValido(id);

    const vehiculo = await this.vehiculoRepositorio.findOne({
      where: { id: Equal(id) },
      relations: ['cliente', 'marca', 'modelo'],
    });

    if (vehiculo === null || vehiculo === undefined) {
      throw new NotFoundException(`El vehículo con el id ${id} no existe`);
    }

    return vehiculo;
  }
}