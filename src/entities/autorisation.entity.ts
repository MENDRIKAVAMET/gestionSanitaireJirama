import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Declaration } from './declaration.entity';

export enum DecisionAutorisation {
  AUTORISEE = 'autorisee',
  REFUSEE = 'refusee',
}

@Entity('autorisations')
export class Autorisation {
  @PrimaryGeneratedColumn()
  id!: number;

  @OneToOne(() => Declaration, (d) => d.autorisation)
  @JoinColumn({ name: 'declaration_id' })
  declaration!: Declaration;

  @Column({ type: 'enum', enum: DecisionAutorisation })
  decision!: DecisionAutorisation;

  @CreateDateColumn({ name: 'date_decision' })
  dateDecision!: Date;

  @Column({ type: 'text', nullable: true })
  commentaire!: string;
}