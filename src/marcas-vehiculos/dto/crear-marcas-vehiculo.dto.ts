import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CrearMarcasVehiculoDto {
    @ApiProperty({ example: 'Toyota' })
    @IsString()
    @MaxLength(20)
    @IsNotEmpty()
    nombre:string;
}
