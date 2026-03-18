import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Max, MaxLength } from 'class-validator';
import { Type } from 'class-transformer';

export class CrearVehiculoDto {

  @ApiProperty({ example: 'vug48A' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(10)
  placa: string;

  @ApiProperty({ example: 2001 })
  @Type(() => Number)
  @IsNumber()
  @Max(new Date().getFullYear())
  anio: number;

  @ApiProperty({ example: '2669be47-2b2a-42d6-8c8e-84e13dde7ec1' })
  @IsString()
  @IsNotEmpty()
  clienteId: string;

  @ApiProperty({ example: 1 })
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  marcaId: number;

  @ApiProperty({ example: 1 })
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  modeloId: number;
}