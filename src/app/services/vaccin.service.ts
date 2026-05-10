import { Injectable, computed, signal } from '@angular/core';
import {
  getFirestore, collection, onSnapshot,
  addDoc, updateDoc, deleteDoc, doc,
  serverTimestamp, query, orderBy
} from 'firebase/firestore';
import { Vaccin } from '../models/vaccin.model';

@Injectable({ providedIn: 'root' })
export class VaccinService {
  private db = getFirestore();
  private vaccinsSignal = signal<Vaccin[]>([]);
  readonly vaccins = this.vaccinsSignal.asReadonly();

  constructor() {
    const q = query(collection(this.db, 'vaccins'), orderBy('createdAt', 'desc'));
    onSnapshot(q, snapshot => {
      this.vaccinsSignal.set(
        snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Vaccin))
      );
    });
  }

  readonly vaccinsImminents = computed(() => {
    const now = new Date();
    const in30 = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    return this.vaccins().filter(v => {
      const rappel = this.toDate(v.dateRappel);
      return rappel <= in30;
    });
  });

  toDate(value: any): Date {
    if (!value) return new Date(0);
    if (value instanceof Date) return value;
    if (value?.toDate) return value.toDate();
    return new Date(value);
  }

  async addVaccin(vaccin: Omit<Vaccin, 'id'>): Promise<void> {
    await addDoc(collection(this.db, 'vaccins'), {
      ...vaccin,
      createdAt: serverTimestamp(),
    });
  }

  async updateVaccin(id: string, data: Partial<Vaccin>): Promise<void> {
    await updateDoc(doc(this.db, 'vaccins', id), data as any);
  }

  async toggleStatut(id: string, current: 'actif' | 'termine'): Promise<void> {
    await updateDoc(doc(this.db, 'vaccins', id), {
      statut: current === 'actif' ? 'termine' : 'actif',
    });
  }

  async deleteVaccin(id: string): Promise<void> {
    await deleteDoc(doc(this.db, 'vaccins', id));
  }
}