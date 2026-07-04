export enum StatutDeclaration {
  DECLAREE = 'declaree',
  EN_ATTENTE_AUTORISATION = 'en_attente_autorisation',
  REFUSEE = 'refusee',
  AUTORISEE = 'autorisee',
  ARRIVEE_CONFIRMEE = 'arrivee_confirmee',
  EN_CONSULTATION = 'en_consultation',
  CLOTUREE = 'cloturee',
}

// Transitions valides — reflète exactement le diagramme d'états-transitions.
// Toute tentative de changement hors de cette table doit être rejetée par le service.
export const TRANSITIONS_AUTORISEES: Record<StatutDeclaration, StatutDeclaration[]> = {
  [StatutDeclaration.DECLAREE]: [StatutDeclaration.EN_ATTENTE_AUTORISATION],
  [StatutDeclaration.EN_ATTENTE_AUTORISATION]: [
    StatutDeclaration.AUTORISEE,
    StatutDeclaration.REFUSEE,
  ],
  [StatutDeclaration.AUTORISEE]: [StatutDeclaration.ARRIVEE_CONFIRMEE],
  [StatutDeclaration.ARRIVEE_CONFIRMEE]: [StatutDeclaration.EN_CONSULTATION],
  [StatutDeclaration.EN_CONSULTATION]: [StatutDeclaration.CLOTUREE],
  [StatutDeclaration.REFUSEE]: [],
  [StatutDeclaration.CLOTUREE]: [],
};