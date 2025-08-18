export enum StatusEnum {
  CONFIRME = 'La balade aura lieu 100%',
  EN_ATTENTE = "La balade peut être annulé",
  ANNULE = ""
}

export enum BaladeTypeEnum {
  ARSOUILLE,
  APPRENTISSAGE,
  CHILL,
  DEBUTANT
}

export interface RendezVous {
  id: number;
  titre: string;
  description: string;
  adresse: string;
  lieu: { lat: number; lng: number };
  date: Date;
  heureRdv: string;
  heureDepart: string;
  typeBalade: BaladeTypeEnum;
  status: StatusEnum;
  nbMotardMax: number;
  createurId: string | undefined;
  participants: string[];
  createdAt: Date;
  distanceKm?: number;
}
