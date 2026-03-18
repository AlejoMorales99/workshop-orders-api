import { IsNotEmpty, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'Alejandro' })
  @IsString()
  @IsNotEmpty()
  usuario: string;


  @ApiProperty({ example: 'alejo12345' })
  @IsString()
  @IsNotEmpty()
  password: string;
}