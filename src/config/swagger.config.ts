import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export function iniciarSwagger(app: INestApplication): void {
  const configuracionSwagger = new DocumentBuilder()
    .setTitle('Talleres mecanicos')
    .setDescription('Api para gestión de órdenes de servicio de talleres mecánicos')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const documentoSwagger = SwaggerModule.createDocument(app, configuracionSwagger);
  SwaggerModule.setup('api', app, documentoSwagger);
}