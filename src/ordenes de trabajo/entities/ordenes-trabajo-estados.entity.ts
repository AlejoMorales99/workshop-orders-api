import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('ordenes-trabajo-estados')
export class OrdenesTrabajoEstados {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, length: 50 })
  nombre: string;

  @Column()
  orden: number;
}