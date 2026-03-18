import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdenesTrabajoEstadosSemilla } from 'src/seeders/ordenes-trabajo-estados-seeder';
import { OrdenesTrabajoEstados } from './entities/ordenes-trabajo-estados.entity';
import { OrdenesTrabajo } from 'src/ordenes de trabajo/entities/ordenes-trabajo-vehiculos.entity';
import { OrdenesTrabajoService } from './ordenes-trabajo.service';
import { OrdenesTrabajoController } from './ordenes-trabajo.controller';
import { VehiculosModule } from 'src/vehiculos/vehiculos.module';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      OrdenesTrabajo,
      OrdenesTrabajoEstados

    ]),
    VehiculosModule,
    AuthModule
  ],
  controllers: [OrdenesTrabajoController],
  providers: [OrdenesTrabajoService, OrdenesTrabajoEstadosSemilla],
  exports: [OrdenesTrabajoEstadosSemilla],
})
export class OrdenesTrabajoModule { }
