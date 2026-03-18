import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Vehiculos } from 'src/vehiculos/entities/vehiculos.entity';
import { AuthModule } from 'src/auth/auth.module';
import { VehiculosService } from './vehiculos.service';
import { ClientesModule } from 'src/clientes/clientes.module';
import { MarcasVehiculosModule } from 'src/marcas-vehiculos/marcas-vehiculos.module';
import { ModelosModule } from 'src/modelos-vehiculos/modelos.module';
import { VehiculosController } from './vehiculos.controller';

@Module({
  imports:
    [
      TypeOrmModule.forFeature([Vehiculos]),
      AuthModule,
      ClientesModule,
      MarcasVehiculosModule,
      ModelosModule,
    ],
  controllers: [VehiculosController],
  providers: [VehiculosService],
  exports: [VehiculosService]
})
export class VehiculosModule { }