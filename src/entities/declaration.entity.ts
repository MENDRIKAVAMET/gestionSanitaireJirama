import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Utilisateur } from './utilisateur.entity';
import { Autorisation } from './autorisation.entity';
import { Consultation } from './consultation.entity';
import { Notification } from './notification.entity';
import { StatutDeclaration } from '../common/enums/statut-declaration.enum';

@Entity('declarations')
export class Declaration {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Utilisateur)
  @JoinColumn({ name: 'agent_id' })
  agent!: Utilisateur;

  @ManyToOne(() => Utilisateur)
  @JoinColumn({ name: 'superieur_id' })
  superieur!: Utilisateur;

  @CreateDateColumn({ name: 'date_declaration' })
  dateDeclaration!: Date;

  @Column({ length: 255 })
  symptomes!: string;

  @Column({ type: 'text', nullable: true })
  description!: string;

  @Column({
    type: 'enum',
    enum: StatutDeclaration,
    default: StatutDeclaration.DECLAREE,
  })
  statut!: StatutDeclaration;

  @OneToOne(() => Autorisation, (a) => a.declaration)
  autorisation!: Autorisation;

  @OneToOne(() => Consultation, (c) => c.declaration)
  consultation!: Consultation;

  @OneToMany(() => Notification, (n) => n.declaration)
  notifications!: Notification[];

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}