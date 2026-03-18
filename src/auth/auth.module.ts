import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';

@Module({

  imports:
    [
      TypeOrmModule.forFeature([Usuario]),
      JwtModule.registerAsync({
        useFactory: () => ({
          secret: process.env.JWT_SECRET!,
          signOptions: { expiresIn: '1h' },
        }),
      }),

    ],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [JwtModule],
})
export class AuthModule { }