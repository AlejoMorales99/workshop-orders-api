import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegistroUsuariosDto } from './dto/registroUsuario.dto';
import { UsuarioRespuesta } from './interface/usuario-respuesta.interface';
import { LoginDto } from './dto/login.dto';

@ApiTags('Auth')
@Controller('auth/')
export class AuthController {

  constructor(private readonly authService: AuthService) { }

  @ApiOperation({ summary: 'Registrar un nuevo usuario' })
  @Post('registrarUsuario')
  registrarUsuario(@Body() registroDto: RegistroUsuariosDto): Promise<UsuarioRespuesta> {
    return this.authService.registrarUsuario(registroDto);
  }


  @ApiOperation({ summary: 'Iniciar sesión' })
  @Post('login')
  iniciarSesion(@Body() loginDto: LoginDto): Promise<string> {
    return this.authService.iniciarSesion(loginDto);
  }
}