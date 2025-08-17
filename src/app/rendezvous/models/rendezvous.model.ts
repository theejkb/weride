export interface RendezVous {
  id: number;
  titre: string;
  description: string;
  adresse: string;
  lieu: { lat: number; lng: number };
  date: Date;
  createurId: number;
  participants: string[];
  createdAt: Date;
}
