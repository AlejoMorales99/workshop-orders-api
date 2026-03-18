import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { iniciarSwagger } from './config/swagger.config';
import { verificarConexionBaseDatos } from './config/database-connection.config';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { OrdenesTrabajoEstadosSemilla } from './seeders/ordenes-trabajo-estados-seeder';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new GlobalExceptionFilter());
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
  }),
  );

  const semilla = app.get(OrdenesTrabajoEstadosSemilla);
  await semilla.sembrar();

  iniciarSwagger(app);
  

  await app.listen(process.env.PORT_APP ?? 3000);
  verificarConexionBaseDatos(app);

  console.log(`App corriendo en http://localhost:${process.env.PORT_APP}`);
  console.log(`Swagger en http://localhost:${process.env.PORT_APP}/api`);

}
bootstrap();
