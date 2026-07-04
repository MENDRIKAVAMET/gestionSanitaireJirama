import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Utilisateur } from './utilisateur.entity';
import { Declaration } from './declaration.entity';

export enum TypeNotification {
  NOUVELLE_DECLARATION = 'nouvelle_declaration',
  DECISION_SUPERIEUR = 'decision_superieur',
  ARRIVEE_CONFIRMEE = 'arrivee_confirmee',
  RESULTAT_MEDICAL = 'resultat_medical',
  RAPPEL_SUIVI = 'rappel_suivi',
}

@Entity('notifications')
export class Notification {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Utilisateur)
  @JoinColumn({ name: 'utilisateur_id' })
  utilisateur!: Utilisateur;

  @ManyToOne(() => Declaration, (d) => d.notifications, { nullable: true })
  @JoinColumn({ name: 'declaration_id' })
  declaration!: Declaration;

  @Column({ type: 'enum', enum: TypeNotification })
  type!: TypeNotification;

  @Column({ length: 255 })
  message!: string;

  @Column({ default: false })
  lu!: boolean;

  @CreateDateColumn({ name: 'date_creation' })
  dateCreation!: Date;
}