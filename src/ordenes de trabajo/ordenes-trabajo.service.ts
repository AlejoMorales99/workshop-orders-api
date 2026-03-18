import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Equal, FindOptionsWhere, Repository } from 'typeorm';
import { OrdenesTrabajo } from 'src/ordenes de trabajo/entities/ordenes-trabajo-vehiculos.entity';
import { OrdenesTrabajoEstados } from './entities/ordenes-trabajo-estados.entity';
import { CrearOrdenDto } from './dto/crear-orden.dto';
import { ActualizarOrdenDto } from './dto/actualizar-orden.dto';
import { VehiculosService } from 'src/vehiculos/vehiculos.service';
import { esIdValido } from 'src/common/helpers/uuid.helper';
import { OrdenRespuesta } from './interfaces/orden-respuesta.interface';
import { FiltrosOrdenDto } from './dto/filtros-orden.dto';

@Injectable()
export class OrdenesTrabajoService {

  constructor(
    @InjectRepository(OrdenesTrabajo)
    private readonly ordenRepositorio: Repository<OrdenesTrabajo>,
    @InjectRepository(OrdenesTrabajoEstados)
    private readonly estadoRepositorio: Repository<OrdenesTrabajoEstados>,
    private readonly vehiculosService: VehiculosService,
  ) { }

  async crearOrden(crearOrdenDto: CrearOrdenDto): Promise<OrdenRespuesta> {

    await this.validarSiExisteOrdenTrabajoVehiculo(crearOrdenDto.vehiculoId);

    const vehiculo = await this.vehiculosService.buscarEntidadVehiculo(crearOrdenDto.vehiculoId);

    const nuevaOrden = this.ordenRepositorio.create({
      descripcion: crearOrdenDto.descripcion,
      vehiculo,
      estado: { id: 1, nombre: "RECEIVED", orden: 1 }
    });

    await this.ordenRepositorio.save(nuevaOrden);

    const datosMapeados = this.mapearRespuesta(nuevaOrden);

    return datosMapeados;
  }

  async buscarTodasLasOrdenes(filtrosOrdenTrabajoDto: FiltrosOrdenDto): Promise<{ data: OrdenRespuesta[], total: number }> {
    const where: FindOptionsWhere<OrdenesTrabajo> = {};

    if (filtrosOrdenTrabajoDto.estado !== undefined) {
      where.estado = await this.validarFiltroEstado(filtrosOrdenTrabajoDto.estado);
    }
    if (filtrosOrdenTrabajoDto.clienteId !== undefined) {
      esIdValido(filtrosOrdenTrabajoDto.clienteId);
      where.vehiculo = { cliente: { id: filtrosOrdenTrabajoDto.clienteId } };
    }
    const [ordenes, total] = await this.ordenRepositorio.findAndCount({
      where,
      relations: ['vehiculo', 'vehiculo.cliente', 'vehiculo.marca', 'vehiculo.modelo', 'estado'],
      skip: (filtrosOrdenTrabajoDto.page - 1) * filtrosOrdenTrabajoDto.limit,
      take: filtrosOrdenTrabajoDto.limit,
    });
    const ordenesMapeadas = ordenes.map(orden => this.mapearRespuesta(orden));
    return { data: ordenesMapeadas, total };
  }

  async buscarUnaOrden(id: string): Promise<OrdenRespuesta> {
    esIdValido(id);

    const orden = await this.ordenRepositorio.findOne({
      where: { id: Equal(id) },
      relations: ['vehiculo', 'vehiculo.cliente', 'vehiculo.marca', "vehiculo.modelo", 'estado'],
    });

    if (orden === null || orden === undefined) {
      throw new NotFoundException(`La orden con el id ${id} no existe`);
    }

    const datosMapeados = this.mapearRespuesta(orden);

    return datosMapeados;
  }

  async actualizarOrden(id: string, actualizarOrdenDto: ActualizarOrdenDto): Promise<OrdenRespuesta> {
    esIdValido(id);

    const resultado = await this.ordenRepositorio.update({ id }, actualizarOrdenDto);

    if (resultado.affected === 0) {
      throw new NotFoundException(`La orden con el id ${id} no existe`);
    }

    return this.buscarUnaOrden(id);
  }

  async cambiarEstado(id: string, nuevoEstadoId: number): Promise<OrdenRespuesta> {
    const orden = await this.buscarUnaOrden(id);

    const estadoActual = orden.estado;
    const nuevoEstado = await this.estadoRepositorio.findOne({
      where: { id: Equal(nuevoEstadoId) },
    });

    if (nuevoEstado === null || nuevoEstado === undefined) {
      throw new NotFoundException(`El Estado con el id ${nuevoEstadoId} no existe`);
    }

    await this.validarTransicionEstado(estadoActual, nuevoEstado);

    orden.estado = nuevoEstado;
    await this.ordenRepositorio.save(orden);

    return orden;
  }

  async eliminarOrden(id: string): Promise<OrdenRespuesta> {
    const orden = await this.buscarUnaOrden(id);
    await this.ordenRepositorio.softDelete(orden.id);
    return orden;
  }

  async validarTransicionEstado(estadoActual: OrdenesTrabajoEstados, nuevoEstado: OrdenesTrabajoEstados): Promise<void> {

    if (estadoActual.orden + 1 !== nuevoEstado.orden) {
      throw new BadRequestException(
        `Transición inválida: no se puede pasar de '${estadoActual.nombre}' a '${nuevoEstado.nombre}'`
      );
    }

  }

  async validarSiExisteOrdenTrabajoVehiculo(id: string): Promise<void> {
    const ordenActiva = await this.ordenRepositorio.findOne({
      where: { vehiculo: Equal(id) },
      relations: ['estado'],
    });

    if (ordenActiva === null || ordenActiva === undefined) {
      return;
    }

    if (ordenActiva.estado.orden !== 4) {
      throw new ConflictException('Este vehículo aún se encuentra en el taller');
    }
  }


  async validarFiltroEstado(nombreEstado: string): Promise<object> {
    const estadoExiste = await this.estadoRepositorio.findOne({
      where: { nombre: Equal(nombreEstado) },
    });

    if (estadoExiste === null || estadoExiste === undefined) {
      throw new NotFoundException(`El estado '${nombreEstado}' no existe`);
    }

    return { nombre: nombreEstado };
  }


  mapearRespuesta(orden: OrdenesTrabajo): OrdenRespuesta {
    return {
      id: orden.id,
      descripcion: orden.descripcion,
      notasTecnico: orden.notasTecnico,
      creadoEn: orden.creadoEn,
      actualizadoEn: orden.actualizadoEn,
      estado: {
        id: orden.estado.id,
        nombre: orden.estado.nombre,
        orden: orden.estado.orden
      },
      vehiculo: {
        id: orden.vehiculo.id,
        placa: orden.vehiculo.placa,
        anio: orden.vehiculo.anio,
        cliente: {
          id: orden.vehiculo.cliente.id,
          nombre: orden.vehiculo.cliente.nombre,
        },
        marca: {
          id: orden.vehiculo.marca.id,
          nombre: orden.vehiculo.marca.nombre,
        },
        modelo: {
          id: orden.vehiculo.modelo.id,
          nombre: orden.vehiculo.modelo.nombre,
        },
      },
    };
  }
}
