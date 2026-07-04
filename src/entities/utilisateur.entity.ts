import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Role } from '../common/enums/role.enum';

@Entity('utilisateurs')
export class Utilisateur {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true, length: 20 })
  matricule!: string;

  @Column({ length: 100 })
  nom!: string;

  @Column({ length: 100 })
  prenom!: string;

  @Column({ unique: true, length: 150 })
  email!: string;

  @Column({ name: 'mot_de_passe' })
  motDePasse!: string;

  @Column({ type: 'enum', enum: Role })
  role!: Role;

  @Column({ nullable: true, length: 100 })
  service!: string;

  @Column({ nullable: true, length: 20 })
  telephone!: string;

  @Column({ default: true })
  actif!: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}