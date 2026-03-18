import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CrearOrdenDto {

  @ApiProperty({ example: 'Cambio de aceite y filtro' })
  @IsString()
  @IsNotEmpty()
  descripcion: string;

 

  @ApiProperty({ example: '2669be47-2b2a-42d6-8c8e-84e13dde7ec1' })
  @IsString()
  @IsNotEmpty()
  vehiculoId: string;
}