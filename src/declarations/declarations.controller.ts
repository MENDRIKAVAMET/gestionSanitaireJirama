import { Controller, Post, Body, Patch, Param, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { StatutDeclaration } from '../common/enums/statut-declaration.enum';
import { DeclarationsService } from './declarations.service';
import { CreateDeclarationDto } from './dto/create-declaration.dto';
import { CurrentUser } from '../auth/current-user.decorator';
import { Utilisateur } from '../entities/utilisateur.entity';

@Controller('declarations')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class DeclarationsController {
  constructor(private readonly declarationsService: DeclarationsService) {}

  @Post()
  @Roles(Role.AGENT)
  declarer(@CurrentUser() agent: Utilisateur, @Body() dto: CreateDeclarationDto) {
    return this.declarationsService.declarer(agent, dto);
  }

  @Patch(':id/autoriser')
  @Roles(Role.SUPERIEUR)
  autoriser(@Param('id') id: number) {
    return this.declarationsService.changerStatut(id, StatutDeclaration.AUTORISEE);
  }

  @Patch(':id/refuser')
  @Roles(Role.SUPERIEUR)
  refuser(@Param('id') id: number) {
    return this.declarationsService.changerStatut(id, StatutDeclaration.REFUSEE);
  }

  @Patch(':id/confirmer-arrivee')
  @Roles(Role.MEDECIN)
  confirmerArrivee(@Param('id') id: number) {
    return this.declarationsService.changerStatut(id, StatutDeclaration.ARRIVEE_CONFIRMEE);
  }
}