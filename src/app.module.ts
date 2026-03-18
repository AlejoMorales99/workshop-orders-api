import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { configuracionBaseDatos } from './config/database.config';
import { AuthModule } from './auth/auth.module';
import { ClientesModule } from './clientes/clientes.module';
import { MarcasVehiculosModule } from './marcas-vehiculos/marcas-vehiculos.module';
import { ModelosModule } from './modelos-vehiculos/modelos.module';
import { VehiculosModule } from './vehiculos/vehiculos.module';
import { OrdenesTrabajoModule } from './ordenes de trabajo/ordenes-trabajo.module';


@Module({
  imports:
    [
      ConfigModule.forRoot({ isGlobal: true }),
      TypeOrmModule.forRoot(configuracionBaseDatos()),
      AuthModule,
      ClientesModule,
      MarcasVehiculosModule,
      ModelosModule,
      VehiculosModule,
      OrdenesTrabajoModule
    ],
  controllers: [],
  providers: [],
})
export class AppModule { }
