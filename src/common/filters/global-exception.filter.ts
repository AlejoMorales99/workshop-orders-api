import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {

  catch(excepcion: unknown, anfitrion: ArgumentsHost): void {
    const contexto = anfitrion.switchToHttp();
    const respuesta = contexto.getResponse<Response>();
    const solicitud = contexto.getRequest<Request>();

    const estado = this.obtenerEstado(excepcion);
    const mensaje = this.obtenerMensaje(excepcion);

    respuesta.status(estado).json({
      statusCode: estado,
      message: mensaje,
      path: solicitud.url,
      timestamp: new Date().toISOString(),
    });
  }

  private obtenerEstado(excepcion: unknown): number {
    return excepcion instanceof HttpException ? excepcion.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
  }

  private obtenerMensaje(excepcion: unknown): string | object {
    if (excepcion instanceof HttpException) {
      const respuesta = excepcion.getResponse();

      return typeof respuesta === 'string' ? respuesta : (respuesta as any).message;
    }

    return 'Error interno del servidor';
  }
}