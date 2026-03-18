import { ApiProperty } from '@nestjs/swagger';
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Exclude } from 'class-transformer';
import { Vehiculos } from 'src/vehiculos/entities/vehiculos.entity';
import { OrdenesTrabajoEstados } from 'src/ordenes de trabajo/entities/ordenes-trabajo-estados.entity';

@Entity('ordenes-trabajo')
export class OrdenesTrabajo {

    @ApiProperty({ example: '2669be47-2b2a-42d6-8c8e-84e13dde7ec1' })
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ApiProperty({ example: 'Cambio mensual de aceite' })
    @Column()
    descripcion: string;

    @ApiProperty({ example: 'Se encontró desgaste en los frenos' })
    @Column({ nullable: true })
    notasTecnico: string;

    @ApiProperty()
    @CreateDateColumn()
    creadoEn: Date;

    @ApiProperty()
    @UpdateDateColumn()
    actualizadoEn: Date;

    @Exclude()
    @DeleteDateColumn()
    eliminadoEn: Date;

    @ManyToOne(() => Vehiculos, { nullable: false })
    @JoinColumn({ name: 'vehiculoId' })
    vehiculo: Vehiculos;

    @ManyToOne(() => OrdenesTrabajoEstados, { nullable: false })
    @JoinColumn({ name: 'estadoId' })
    estado: OrdenesTrabajoEstados;
}