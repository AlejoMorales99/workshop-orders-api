import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ModelosVehiculos } from 'src/modelos-vehiculos/entities/modelo-vehiculo.entity';
import { ModelosVehiculosService } from 'src/modelos-vehiculos/modelos-vehiculos.service';
import { ModelosVehiculosController } from 'src/modelos-vehiculos/modelos-vehiculos.controller';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ModelosVehiculos]),
    AuthModule,
  ],
  controllers: [ModelosVehiculosController],
  providers: [ModelosVehiculosService],
  exports: [ModelosVehiculosService]
})
export class ModelosModule { }