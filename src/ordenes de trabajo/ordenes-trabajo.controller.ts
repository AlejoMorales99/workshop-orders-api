import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { OrdenesTrabajoService } from 'src/ordenes de trabajo/ordenes-trabajo.service';
import { CrearOrdenDto } from './dto/crear-orden.dto';
import { ActualizarOrdenDto } from './dto/actualizar-orden.dto';
import { JwtGuard } from 'src/common/guards/jwt.guard';
import { CambiarEstadoDto } from './dto/cambiar-estado.dto';
import { OrdenRespuesta } from './interfaces/orden-respuesta.interface';
import { FiltrosOrdenDto } from './dto/filtros-orden.dto';

@ApiTags('Ordenes de Trabajo')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('ordenesTrabajo/')
export class OrdenesTrabajoController {

    constructor(private readonly OrdenesTrabajoService: OrdenesTrabajoService) { }

    @ApiOperation({ summary: 'Crear una orden de trabajo' })
    @Post("crearOrdeneDeTrabajo")
    crearOrden(@Body() crearOrdenDto: CrearOrdenDto): Promise<OrdenRespuesta> {
        return this.OrdenesTrabajoService.crearOrden(crearOrdenDto);
    }

    @ApiOperation({ summary: 'Obtener todas las ordenes de trabajo' })
    @Get("obtenerOrdenesDeTrabajo")
    buscarTodasLasOrdenes(@Query() filtrosOrdenTrabajoDto: FiltrosOrdenDto): Promise<{ data: OrdenRespuesta[], total: number }> {
        return this.OrdenesTrabajoService.buscarTodasLasOrdenes(filtrosOrdenTrabajoDto);
    }

    @ApiOperation({ summary: 'Obtener una orden de trabajo por id' })
    @Get('obtenerUnaOrdenDeTrabajo/:id')
    buscarUnaOrden(@Param('id') id: string): Promise<OrdenRespuesta> {
        return this.OrdenesTrabajoService.buscarUnaOrden(id);
    }

    @ApiOperation({ summary: 'Actualizar una orden de trabajo' })
    @Patch('actualizarUnaOrdenDeTrabajo/:id')
    actualizarOrden(@Param('id') id: string, @Body() actualizarOrdenDto: ActualizarOrdenDto): Promise<OrdenRespuesta> {
        return this.OrdenesTrabajoService.actualizarOrden(id, actualizarOrdenDto);
    }

    @ApiOperation({ summary: 'Cambiar estado de una orden de trabajo' })
    @Patch('cambiarEstadoOrdenDeTrabajo:id/status') cambiarEstado(@Param('id') id: string, @Body() cambiarEstadoDto: CambiarEstadoDto): Promise<OrdenRespuesta> {
        return this.OrdenesTrabajoService.cambiarEstado(id, cambiarEstadoDto.estadoId);
    }

    @ApiOperation({ summary: 'Eliminar una orden de trabajo' })
    @Delete('eliminarUnaOrdenDeTrabajo:id')
    eliminarOrden(@Param('id') id: string): Promise<OrdenRespuesta> {
        return this.OrdenesTrabajoService.eliminarOrden(id);
    }
}