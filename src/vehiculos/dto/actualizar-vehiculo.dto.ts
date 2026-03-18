import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class ActualizarVehiculoDto {

  @ApiPropertyOptional({ example: 'IEF36H' })
  @IsString()
  @IsOptional()
  @MaxLength(10)
  placa?: string;

  @ApiPropertyOptional({ example: 2026 })
  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  @Min(1900)
  @Max(new Date().getFullYear())
  anio?: number;

  @ApiPropertyOptional({ example: '2669be47-2b2a-42d6-8c8e-84e13dde7ec1' })
  @IsString()
  @IsOptional()
  clienteId?: string;

  @ApiPropertyOptional({ example: 1 })
  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  marcaId?: number;

  @ApiPropertyOptional({ example: 1 })
  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  modeloId?: number;
}