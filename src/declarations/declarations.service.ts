import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Declaration } from '../entities/declaration.entity';
import { Utilisateur } from '../entities/utilisateur.entity';
import {
  StatutDeclaration,
  TRANSITIONS_AUTORISEES,
} from '../common/enums/statut-declaration.enum';
import { CreateDeclarationDto } from './dto/create-declaration.dto';

@Injectable()
export class DeclarationsService {
  constructor(
    @InjectRepository(Declaration)
    private readonly declarationRepo: Repository<Declaration>,
  ) {}

  // Étape 1 : l'agent déclare un symptôme
  async declarer(agent: Utilisateur, dto: CreateDeclarationDto): Promise<Declaration> {
    const declaration = this.declarationRepo.create({
      agent,
      superieur: { id: dto.superieurId } as Utilisateur,
      symptomes: dto.symptomes,
      description: dto.description,
      statut: StatutDeclaration.DECLAREE,
    });
    const saved = await this.declarationRepo.save(declaration);

    // Transition immédiate : notification envoyée, donc en attente de décision
    return this.changerStatut(saved.id, StatutDeclaration.EN_ATTENTE_AUTORISATION);
    // TODO : émettre un événement -> NotificationsService.notifierSuperieur(saved)
  }

  // Garde-fou central : n'autorise que les transitions définies dans le diagramme d'états
  async changerStatut(
    declarationId: number,
    nouveauStatut: StatutDeclaration,
  ): Promise<Declaration> {
    const declaration = await this.declarationRepo.findOne({
      where: { id: declarationId },
    });
    if (!declaration) {
      throw new NotFoundException('Déclaration introuvable');
    }

    const transitionsValides = TRANSITIONS_AUTORISEES[declaration.statut];
    if (!transitionsValides.includes(nouveauStatut)) {
      throw new BadRequestException(
        `Transition invalide : ${declaration.statut} -> ${nouveauStatut}`,
      );
    }

    declaration.statut = nouveauStatut;
    return this.declarationRepo.save(declaration);
  }
}