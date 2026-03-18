import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ClientesService } from './clientes.service';
import { CrearClienteDto } from './dto/crear-cliente.dto';
import { ActualizarClienteDto } from './dto/actualizar-cliente.dto';
import { PaginacionDto } from '../common/dto/paginacion.dto';
import { JwtGuard } from '../common/guards/jwt.guard';
import { Clientes } from './entities/clientes.entity';

@ApiTags('Clientes')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('clientes/')
export class ClientesController {

  constructor(private readonly clientesService: ClientesService) { }

  @ApiOperation({ summary: 'Crear un cliente' })
  @Post("crearCliente")
  crearCliente(@Body() crearClienteDto: CrearClienteDto): Promise<Clientes> {
    return this.clientesService.crearCliente(crearClienteDto);
  }

  @ApiOperation({ summary: 'Obtener todos los clientes' })
  @Get("obtenerTodosLosClientes")
  buscarTodosLosClientes(@Query() paginacionDto: PaginacionDto): Promise<{ data: Clientes[], total: number }> {
    return this.clientesService.buscarTodosLosClientes(paginacionDto);
  }

  @ApiOperation({ summary: 'Obtener un cliente por id' })
  @Get('obtenerUnCliente/:id')
  buscarUnCliente(@Param('id') id: string): Promise<Clientes> {
    return this.clientesService.buscarUnCliente(id);
  }

  @ApiOperation({ summary: 'Actualizar un cliente' })
  @Patch('actualizarUnCliente/:id') actualizarCliente(@Param('id') id: string, @Body() actualizarClienteDto: ActualizarClienteDto): Promise<ActualizarClienteDto> {
    return this.clientesService.actualizarCliente(id, actualizarClienteDto);
  }

  @ApiOperation({ summary: 'Eliminar un cliente' })
  @Delete('eliminarUnCliente/:id') eliminarCliente(@Param('id') id: string): Promise<Clientes> {
    return this.clientesService.eliminarCliente(id);
  }
}