// src/common/helpers/uuid.helper.ts
import { BadRequestException } from '@nestjs/common';
import { validate as esUuidValido } from 'uuid';

export function esIdValido(id: string): void {
  if (esUuidValido(id) === false) {
    throw new BadRequestException(`El id '${id}' no es un UUID válido`);
  }
}