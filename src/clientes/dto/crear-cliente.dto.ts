import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CrearClienteDto {

  @ApiProperty({ example: 'Alejandro' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nombre: string;

  @ApiProperty({ example: 'Alejandro@gmail.com' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example: '3002082778' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  telefono: string;
}