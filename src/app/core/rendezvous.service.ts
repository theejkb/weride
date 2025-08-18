import { Injectable } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  doc,
  docData,
  addDoc,
  updateDoc,
  deleteDoc,
  arrayUnion,
  arrayRemove
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { RendezVous } from '../rendezvous/models/rendezvous.model';

@Injectable({
  providedIn: 'root'
})
export class RendezvousService {
  private rdvCollection = collection(this.firestore, 'rdv');

  constructor(private firestore: Firestore) {}

  getAllRdv(): Observable<RendezVous[]> {
    return collectionData(this.rdvCollection, { idField: 'id' }) as Observable<RendezVous[]>;
  }

  getRdvById(id: string): Observable<RendezVous | undefined> {
    const rdvDoc = doc(this.firestore, `rdv/${id}`);
    return docData(rdvDoc, { idField: 'id' }) as Observable<RendezVous | undefined>;
  }

  async createRdv(rdv: RendezVous): Promise<void> {
    await addDoc(this.rdvCollection, rdv);
  }

  async updateRdv(id: string, rdv: Partial<RendezVous>): Promise<void> {
    const rdvDoc = doc(this.firestore, `rdv/${id}`);
    await updateDoc(rdvDoc, { ...rdv });
  }

  async deleteRdv(id: string): Promise<void> {
    const rdvDoc = doc(this.firestore, `rdv/${id}`);
    await deleteDoc(rdvDoc);
  }

  async joinRdv(rdvId: string, userId: string): Promise<void> {
    const rdvDoc = doc(this.firestore, `rdv/${rdvId}`);
    await updateDoc(rdvDoc, {
      participants: arrayUnion(userId)
    });
  }

  async leaveRdv(rdvId: string, userId: string): Promise<void> {
    const rdvDoc = doc(this.firestore, `rdv/${rdvId}`);
    await updateDoc(rdvDoc, {
      participants: arrayRemove(userId)
    });
  }
}
