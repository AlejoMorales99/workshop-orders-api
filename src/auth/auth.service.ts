import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity';
import { Equal, Repository } from 'typeorm';
import { RegistroUsuariosDto } from './dto/registroUsuario.dto';
import * as bcrypt from 'bcrypt';
import { UsuarioRespuesta } from './interface/usuario-respuesta.interface'
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {

  constructor(@InjectRepository(Usuario) private readonly usuarioRepositorio: Repository<Usuario>, private readonly jwtService: JwtService) { }

  async registrarUsuario(registroDto: RegistroUsuariosDto): Promise<UsuarioRespuesta> {
    await this.verificarUsuarioDisponible(registroDto.usuario);

    const passwordEncriptado = await this.encriptarPassword(registroDto.password);

    const nuevoUsuario = this.usuarioRepositorio.create({
      usuario: registroDto.usuario,
      password: passwordEncriptado,
    });

    await this.usuarioRepositorio.save(nuevoUsuario);

    return {
      usuario: nuevoUsuario.usuario,
      creadoEn: nuevoUsuario.creadoEn,
    };
  }

  async verificarUsuarioDisponible(usuario: string): Promise<void> {
    const usuarioExiste = await this.usuarioRepositorio.findOne({
      where: { usuario: Equal(usuario) },
    });

    if (usuarioExiste !== null && usuarioExiste !== undefined) {
      throw new ConflictException(`El usuario ${usuario} ya existe`);
    }
  }

  async encriptarPassword(password: string): Promise<string> {
    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS!);
    return bcrypt.hash(password, saltRounds);
  }




  async iniciarSesion(loginDto: LoginDto): Promise<string> {
    const usuario = await this.verificarUsuario(loginDto.usuario);
    await this.verificarPassword(loginDto.password, usuario.password);
    const token = this.generarToken(usuario);
    return token;
  }

  async verificarPassword(passwordIngresado: string, passwordGuardado: string): Promise<void> {
    const passwordValido = await bcrypt.compare(passwordIngresado, passwordGuardado);

    if (passwordValido === false) {
      throw new UnauthorizedException('Credenciales inválidas');
    }
  }

  async verificarUsuario(usuario: string): Promise<Usuario> {
    const usuarioEncontrado = await this.usuarioRepositorio.findOne({
      where: { usuario: Equal(usuario) },
    });

    if (usuarioEncontrado === null || usuarioEncontrado === undefined) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    return usuarioEncontrado;
  }

  generarToken(usuario: Usuario): string {
    const informacionToken = { id: usuario.id, usuario: usuario.usuario };
    return this.jwtService.sign(informacionToken);
  }



}
