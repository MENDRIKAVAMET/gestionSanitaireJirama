import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  ManyToOne,
  OneToMany,
  JoinColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Declaration } from './declaration.entity';
import { Utilisateur } from './utilisateur.entity';
import { SuiviMedical } from './suivi-medical.entity';

@Entity('consultations')
export class Consultation {
  @PrimaryGeneratedColumn()
  id!: number;

  @OneToOne(() => Declaration, (d) => d.consultation)
  @JoinColumn({ name: 'declaration_id' })
  declaration!: Declaration;

  @ManyToOne(() => Utilisateur)
  @JoinColumn({ name: 'medecin_id' })
  medecin!: Utilisateur;

  @Column({ name: 'date_arrivee', nullable: true })
  dateArrivee!: Date;

  @Column({ name: 'date_consultation', nullable: true })
  dateConsultation!: Date;

  @Column({ type: 'text', nullable: true })
  diagnostic!: string;

  @Column({ nullable: true })
  aptitude!: boolean;

  @Column({ name: 'duree_arret_jours', nullable: true })
  dureeArretJours!: number;

  @Column({ name: 'date_reprise_prevue', type: 'date', nullable: true })
  dateRepriseRrevue!: Date;

  @OneToMany(() => SuiviMedical, (s) => s.consultation)
  suivis!: SuiviMedical[];

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}