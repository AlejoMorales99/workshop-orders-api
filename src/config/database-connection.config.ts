import { INestApplication } from '@nestjs/common';
import { DataSource } from 'typeorm';

export function verificarConexionBaseDatos(app: INestApplication): void {
  const obtenerConecxion = app.get(DataSource);

  if (obtenerConecxion.isInitialized === true) {
    console.log(`Conectado a la base de datos: ${process.env.DB_NAME}`);
  } else {
    console.error('Error al conectar a la base de datos');
  }
}