import { ApiProperty } from '@nestjs/swagger';
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Exclude } from 'class-transformer';
import { Clientes } from 'src/clientes/entities/clientes.entity';
import { MarcasVehiculo } from 'src/marcas-vehiculos/entities/marcas-vehiculo.entity';
import { ModelosVehiculos } from 'src/modelos-vehiculos/entities/modelo-vehiculo.entity';

@Entity('vehiculos')
export class Vehiculos {

  @ApiProperty({ example: '2669be47-2b2a-42d6-8c8e-84e13dde7ec1' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ example: 'vug48A' })
  @Column({ unique: true, length: 10 })
  placa: string;

  @ApiProperty({ example: 2020 })
  @Column()
  anio: number;

  @ApiProperty()
  @CreateDateColumn()
  creadoEn: Date;

  @ApiProperty()
  @UpdateDateColumn()
  actualizadoEn: Date;

  @Exclude()
  @DeleteDateColumn()
  eliminadoEn: Date;

  @ManyToOne(() => Clientes, { nullable: false })
  @JoinColumn({ name: 'clienteId' })
  cliente: Clientes;

  @ManyToOne(() => MarcasVehiculo, { nullable: false })
  @JoinColumn({ name: 'marcaId' })
  marca: MarcasVehiculo;

  @ManyToOne(() => ModelosVehiculos, { nullable: false })
  @JoinColumn({ name: 'modeloId' })
  modelo: ModelosVehiculos;
}