import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class JwtGuard implements CanActivate {

  constructor(private readonly jwtService: JwtService) { }

  async canActivate(context: ExecutionContext): Promise<boolean> {

    const solicitud = context.switchToHttp().getRequest<Request>();

    const encabezado = solicitud.headers.authorization;

    if (encabezado === null || encabezado === undefined) {
      throw new UnauthorizedException('Token no proporcionado');
    }

    const token = encabezado.split(' ')[1];

    if (token === null || token === undefined) {
      throw new UnauthorizedException('Formato inválido, use: Bearer <token>');
    }

    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: process.env.JWT_SECRET,
      });

      solicitud['usuario'] = payload;
      return true;

    } catch {
      throw new UnauthorizedException('Token inválido o expirado');
    }
  }
}
