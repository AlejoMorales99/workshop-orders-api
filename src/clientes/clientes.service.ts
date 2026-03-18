import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Clientes } from './entities/clientes.entity';
import { Equal, Repository } from 'typeorm';
import { CrearClienteDto } from './dto/crear-cliente.dto';
import { PaginacionDto } from 'src/common/dto/paginacion.dto';
import { ActualizarClienteDto } from './dto/actualizar-cliente.dto';
import { esIdValido } from 'src/common/helpers/uuid.helper';
@Injectable()
export class ClientesService {


    constructor(@InjectRepository(Clientes) private readonly clienteRepositorio: Repository<Clientes>) { }

    async crearCliente(crearClienteDto: CrearClienteDto): Promise<Clientes> {
        await this.verificarEmailDisponibleCliente(crearClienteDto.email);

        const nuevoCliente = this.clienteRepositorio.create({
            nombre: crearClienteDto.nombre,
            email: crearClienteDto.email,
            telefono: crearClienteDto.telefono,
        });

        await this.clienteRepositorio.save(nuevoCliente);

        return nuevoCliente;
    }

    async buscarTodosLosClientes(paginacionDto: PaginacionDto): Promise<{ data: Clientes[], total: number }> {
        const [clientes, total] = await this.clienteRepositorio.findAndCount({
            skip: (paginacionDto.page - 1) * paginacionDto.limit,
            take: paginacionDto.limit,
        });

        return {
            data: clientes,
            total
        };
    }


    async buscarUnCliente(id: string): Promise<Clientes> {

        esIdValido(id);

        const cliente = await this.clienteRepositorio.findOne({
            where: { id: Equal(id) }
        });

        if (cliente === null || cliente === undefined) {
            throw new NotFoundException(`Cliente con el id ${id} no existe`);
        }

        return cliente;
    }


    async verificarEmailDisponibleCliente(email: string): Promise<void> {
        const emailClienteExiste = await this.clienteRepositorio.findOne({
            where: { email: Equal(email) }
        });

        if (emailClienteExiste !== null && emailClienteExiste !== undefined) {
            throw new ConflictException(`Ya existe un cliente con el email ${email}`);
        }
    }

    async eliminarCliente(id: string): Promise<Clientes> {
        const cliente = await this.buscarUnCliente(id);
        await this.clienteRepositorio.softDelete(cliente.id);
        return cliente;
    }


    async actualizarCliente(id: string, actualizarClienteDto: ActualizarClienteDto): Promise<ActualizarClienteDto> {

        esIdValido(id);

        if (actualizarClienteDto.email !== undefined && actualizarClienteDto.email !== '') {
            await this.verificarEmailDisponibleCliente(actualizarClienteDto.email);
        }

        const resultado = await this.clienteRepositorio.update({ id }, actualizarClienteDto);

        if (resultado.affected === 0) {
            throw new NotFoundException(`Cliente con el id ${id} no existe`);
        }

        return actualizarClienteDto
    }




}
