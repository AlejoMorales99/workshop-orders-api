import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { VehiculosService } from './vehiculos.service';
import { CrearVehiculoDto } from './dto/crear-vehiculo.dto';
import { ActualizarVehiculoDto } from './dto/actualizar-vehiculo.dto';
import { PaginacionDto } from 'src/common/dto/paginacion.dto';
import { JwtGuard } from 'src/common/guards/jwt.guard';
import { VehiculoRespuesta } from './interface/VehiculoRespuesta';

@ApiTags('Vehiculos')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('vehiculos')
export class VehiculosController {

  constructor(private readonly vehiculosService: VehiculosService) { }

  @ApiOperation({ summary: 'Crear un vehículo' })
  @Post()
  crearVehiculo(@Body() crearVehiculoDto: CrearVehiculoDto): Promise<VehiculoRespuesta> {
    return this.vehiculosService.crearVehiculo(crearVehiculoDto);
  }

  @ApiOperation({ summary: 'Obtener todos los vehículos' })
  @Get()
  buscarTodosLosVehiculos(@Query() paginacionDto: PaginacionDto): Promise<{ data: VehiculoRespuesta[], total: number }> {
    return this.vehiculosService.buscarTodosLosVehiculos(paginacionDto);
  }

  @ApiOperation({ summary: 'Obtener un vehículo por id' })
  @Get(':id')
  buscarUnVehiculo(@Param('id') id: string): Promise<VehiculoRespuesta> {
    return this.vehiculosService.buscarUnVehiculo(id);
  }

  @ApiOperation({ summary: 'Actualizar un vehículo' })
  @Patch(':id') actualizarVehiculo(@Param('id') id: string, @Body() actualizarVehiculoDto: ActualizarVehiculoDto): Promise<ActualizarVehiculoDto> {
    return this.vehiculosService.actualizarVehiculo(id, actualizarVehiculoDto);
  }

  @ApiOperation({ summary: 'Eliminar un vehículo' })
  @Delete(':id')
  eliminarVehiculo(@Param('id') id: string): Promise<VehiculoRespuesta> {
    return this.vehiculosService.eliminarVehiculo(id);
  }
}