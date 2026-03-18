import {IsNotEmpty, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegistroUsuariosDto {
  @ApiProperty({ example: 'Alejandro' })
  @IsString()
  @IsNotEmpty()
  usuario: string;


  @ApiProperty({ example: 'alejo12345' })
  @IsString()
  @MinLength(8)
  @IsNotEmpty()
  password: string;
}