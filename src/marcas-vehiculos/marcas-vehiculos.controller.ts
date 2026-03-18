import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { MarcasVehiculosService } from 'src/marcas-vehiculos/marcas-vehiculos.service'
import { CrearMarcasVehiculoDto } from 'src/marcas-vehiculos/dto/crear-marcas-vehiculo.dto'
import { ActualizarMarcaDto } from 'src/marcas-vehiculos/dto/actualizar-marcas-vehiculo.dto';
import { PaginacionDto } from 'src/common/dto/paginacion.dto';
import { JwtGuard } from 'src/common/guards/jwt.guard';
import { MarcasVehiculo } from 'src/marcas-vehiculos/entities/marcas-vehiculo.entity';

@ApiTags('Marcas')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('marcas/')
export class MarcasVehiculosController {

  constructor(private readonly MarcasVehiculosService: MarcasVehiculosService) { }

  @ApiOperation({ summary: 'Crear una marca' })
  @Post('crearMarca')
  crearMarca(@Body() crearMarcaDto: CrearMarcasVehiculoDto): Promise<MarcasVehiculo> {
    return this.MarcasVehiculosService.crearMarca(crearMarcaDto);
  }

  @ApiOperation({ summary: 'Obtener todas las marcas' })
  @Get('obtenerTodasLasMarcas')
  buscarTodasLasMarcas(@Query() paginacionDto: PaginacionDto): Promise<{ data: MarcasVehiculo[], total: number }> {
    return this.MarcasVehiculosService.buscarTodasLasMarcas(paginacionDto);
  }

  @ApiOperation({ summary: 'Obtener una marca por id' })
  @Get('obtenerUnaMarca/:id')
  buscarUnaMarca(@Param('id', ParseIntPipe) id: number): Promise<MarcasVehiculo> {
    return this.MarcasVehiculosService.buscarUnaMarca(id);
  }

  @ApiOperation({ summary: 'Actualizar una marca' })
  @Patch('actalizarUnaMarca/:id')
  actualizarMarca(@Param('id', ParseIntPipe) id: number, @Body() actualizarMarcaDto: ActualizarMarcaDto): Promise<ActualizarMarcaDto> {
    return this.MarcasVehiculosService.actualizarMarca(id, actualizarMarcaDto);
  }

  @ApiOperation({ summary: 'Eliminar una marca' })
  @Delete('eliminarUnaMarca/:id')
  eliminarMarca(@Param('id', ParseIntPipe) id: number): Promise<MarcasVehiculo> {
    return this.MarcasVehiculosService.eliminarMarca(id);
  }
}