import { Timestamp } from 'firebase/firestore';

export interface Vaccin {
  id?: string;
  nomAnimal: string;
  typeVaccin: string;
  dateAdministration: Timestamp | Date;
  dateRappel: Timestamp | Date;
  veterinaire: string;
  statut: 'actif' | 'termine';
  createdAt?: any;
}