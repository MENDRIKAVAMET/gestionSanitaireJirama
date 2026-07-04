import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Consultation } from './consultation.entity';

export enum StatutSuivi {
  PLANIFIE = 'planifie',
  EFFECTUE = 'effectue',
  ANNULE = 'annule',
}

@Entity('suivis_medicaux')
export class SuiviMedical {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Consultation, (c) => c.suivis)
  @JoinColumn({ name: 'consultation_id' })
  consultation!: Consultation;

  @Column({ name: 'date_prevue', type: 'date' })
  datePrevue!: Date;

  @Column({ type: 'enum', enum: StatutSuivi, default: StatutSuivi.PLANIFIE })
  statut!: StatutSuivi;

  @Column({ type: 'text', nullable: true })
  notes!: string;
}