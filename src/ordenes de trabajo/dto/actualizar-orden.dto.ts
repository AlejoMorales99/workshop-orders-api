import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class ActualizarOrdenDto {

  @ApiPropertyOptional({ example: 'Cambio de aceite y filtro' })
  @IsString()
  @IsOptional()
  descripcion?: string;

  @ApiPropertyOptional({ example: 'Se encontró desgaste en los frenos' })
  @IsString()
  @IsOptional()
  notasTecnico?: string;
}