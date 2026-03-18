import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class ActualizarModeloDto {

  @ApiPropertyOptional({ example: 'f-series' })
  @IsString()
  @IsOptional()
  @MaxLength(20)
  nombre?: string;
}