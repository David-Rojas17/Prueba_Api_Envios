import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

// Estados posibles que puede tener un envio
export enum EstadoEnvio {
  PENDIENTE = 'Pendiente',
  EN_TRANSITO = 'En tránsito',
  ENTREGADO = 'Entregado',
  CANCELADO = 'Cancelado',
}

@Entity()
export class Shipment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  origen: string;

  @Column()
  destino: string;

  @Column()
  remitente: string;

  @Column()
  destinatario: string;

  @Column('float')
  peso_kg: number;

  @Column({ nullable: true })
  descripcion: string;

  @Column({
    type: 'text',
    default: EstadoEnvio.PENDIENTE,
  })
  estado: EstadoEnvio;

  @CreateDateColumn()
  fecha_creacion: Date;

  @UpdateDateColumn()
  fecha_actualizacion: Date;
}
