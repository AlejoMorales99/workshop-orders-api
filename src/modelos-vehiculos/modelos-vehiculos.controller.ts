import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ModelosVehiculosService } from 'src/modelos-vehiculos/modelos-vehiculos.service';
import { CrearModeloDto } from 'src/modelos-vehiculos/dto/crear-modelo.dto';
import { ActualizarModeloDto } from 'src/modelos-vehiculos/dto/actualizar-modelo.dto';
import { PaginacionDto } from 'src/common/dto/paginacion.dto';
import { JwtGuard } from 'src/common/guards/jwt.guard';
import { ModelosVehiculos } from 'src/modelos-vehiculos/entities/modelo-vehiculo.entity';

@ApiTags('Modelos')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('modelos/')
export class ModelosVehiculosController {

    constructor(private readonly modelosVehiculosService: ModelosVehiculosService) { }

    @ApiOperation({ summary: 'Crear un modelo' })
    @Post("crearModelo")
    crearModelo(@Body() crearModeloDto: CrearModeloDto): Promise<ModelosVehiculos> {
        return this.modelosVehiculosService.crearModelo(crearModeloDto);
    }

    @ApiOperation({ summary: 'Obtener todos los modelos' })
    @Get("obtenerTodosLosModelos")
    buscarTodosLosModelos(@Query() paginacionDto: PaginacionDto): Promise<{ data: ModelosVehiculos[], total: number }> {
        return this.modelosVehiculosService.buscarTodosLosModelos(paginacionDto);
    }

    @ApiOperation({ summary: 'Obtener un modelo por id' })
    @Get('obtenerUnModelo/:id')
    buscarUnModelo(@Param('id', ParseIntPipe) id: number): Promise<ModelosVehiculos> {
        return this.modelosVehiculosService.buscarUnModelo(id);
    }

    @ApiOperation({ summary: 'Actualizar un modelo' })
    @Patch('actualizarUnModelo/:id')
    actualizarModelo(@Param('id', ParseIntPipe) id: number, @Body() actualizarModeloDto: ActualizarModeloDto): Promise<ActualizarModeloDto> {
        return this.modelosVehiculosService.actualizarModelo(id, actualizarModeloDto);
    }

    @ApiOperation({ summary: 'Eliminar un modelo' })
    @Delete('eliminarUnModelo/:id')
    eliminarModelo(@Param('id', ParseIntPipe) id: number): Promise<ModelosVehiculos> {
        return this.modelosVehiculosService.eliminarModelo(id);
    }
}