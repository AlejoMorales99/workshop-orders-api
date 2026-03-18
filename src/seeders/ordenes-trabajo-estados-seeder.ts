import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrdenesTrabajoEstados } from 'src/ordenes de trabajo/entities/ordenes-trabajo-estados.entity';

@Injectable()
export class OrdenesTrabajoEstadosSemilla {

    constructor(@InjectRepository(OrdenesTrabajoEstados) private readonly estadoRepositorio: Repository<OrdenesTrabajoEstados>) { }

    async sembrar(): Promise<void> {
        const estados = [
            { id: 1, nombre: 'RECEIVED', orden: 1 },
            { id: 2, nombre: 'IN_PROGRESS', orden: 2 },
            { id: 3, nombre: 'COMPLETED', orden: 3 },
            { id: 4, nombre: 'DELIVERED', orden: 4 },
        ];

        for (let i = 0; i < estados.length; i++) {
            const existe = await this.estadoRepositorio.findOne({
                where: { id: estados[i].id },
            });

            if (existe === null || existe === undefined) {
                await this.estadoRepositorio.save(estados[i]);
            }
        }

        
    }
}