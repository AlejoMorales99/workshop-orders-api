import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { PaginacionDto } from 'src/common/dto/paginacion.dto';

export class FiltrosOrdenDto extends PaginacionDto {

  @ApiPropertyOptional({ example: 'RECEIVED' })
  @IsString()
  @IsOptional()
  estado?: string;

  @ApiPropertyOptional({ example: '2669be47-2b2a-42d6-8c8e-84e13dde7ec1' })
  @IsString()
  @IsOptional()
  clienteId?: string;
}