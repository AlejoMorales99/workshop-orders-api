import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class ActualizarMarcaDto {

  @ApiPropertyOptional({ example: 'twingo' })
  @IsString()
  @IsOptional()
  @MaxLength(20)
  nombre?: string;
}