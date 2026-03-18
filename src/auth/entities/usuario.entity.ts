import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('usuarios')
export class Usuario {

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  usuario: string;


  @Column({ length: 100 })
  password: string;

  @CreateDateColumn()
  creadoEn: Date;
}