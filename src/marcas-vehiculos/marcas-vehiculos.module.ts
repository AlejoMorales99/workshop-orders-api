import { Module } from '@nestjs/common';
import { MarcasVehiculosService } from './marcas-vehiculos.service';
import { MarcasVehiculosController } from './marcas-vehiculos.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MarcasVehiculo } from './entities/marcas-vehiculo.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: 
  [ 
    TypeOrmModule.forFeature([MarcasVehiculo]),
    AuthModule
  ],
  controllers: [MarcasVehiculosController],
  providers: [MarcasVehiculosService],
  exports: [MarcasVehiculosService]
})
export class MarcasVehiculosModule {}
